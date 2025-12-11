import fs from "node:fs";
import path from "node:path";
import url from "node:url";
import { execSync } from "node:child_process";

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ============================================
// Helper Functions
// ============================================

function toPascalCase(str: string): string {
  return str
    .split(/[-_/{}]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join("");
}

function toCamelCase(str: string): string {
  const pascal = toPascalCase(str);
  return pascal.charAt(0).toLowerCase() + pascal.slice(1);
}

function getOperationName(path: string, method: string, operationId?: string): string {
  if (operationId) {
    return toCamelCase(operationId);
  }
  
  // Generate name from path and method
  const cleanPath = path.replace(/^\//, "").replace(/\/$/, "");
  const parts = cleanPath.split("/").filter((p) => !p.startsWith("{"));
  const resource = parts[parts.length - 1] || parts[0] || "resource";
  
  return toCamelCase(`${method}-${resource}`);
}

function getQueryKeyName(path: string, operationId?: string): string {
  if (operationId) {
    return toCamelCase(operationId);
  }
  
  const cleanPath = path.replace(/^\//, "").replace(/\/$/, "");
  const parts = cleanPath.split("/").filter((p) => !p.startsWith("{"));
  return toCamelCase(parts.join("-") || "default");
}

function hasPathParams(path: string): boolean {
  return path.includes("{");
}

function getPathParams(path: string): string[] {
  const matches = path.match(/\{([^}]+)\}/g);
  return matches ? matches.map((m) => m.slice(1, -1)) : [];
}

function generateHooksFromSpec(spec: any, apiName: string) {
  const paths = spec.paths || {};
  const queryKeyGroups = new Set<string>();
  
  // Group endpoints by tag/controller
  const controllerGroups = new Map<string, any[]>();
  
  // Collect all resources for query keys and group by tags
  Object.entries(paths).forEach(([pathUrl, pathItem]: [string, any]) => {
    const cleanPath = pathUrl.replace(/^\//, "").replace(/\/$/, "");
    const parts = cleanPath.split("/").filter((p) => !p.startsWith("{"));
    if (parts.length > 0) {
      queryKeyGroups.add(parts[0]);
    }
    
    // Get tags from any operation in this path
    let tags: string[] = [];
    ['get', 'post', 'put', 'patch', 'delete'].forEach((method) => {
      if (pathItem[method]?.tags) {
        tags = [...tags, ...pathItem[method].tags];
      }
    });
    
    // If no tags, use first path segment as controller name
    if (tags.length === 0) {
      tags = [parts[0] || 'default'];
    }
    
    // Add path to each tag group
    tags.forEach((tag) => {
      const controllerName = toPascalCase(tag);
      if (!controllerGroups.has(controllerName)) {
        controllerGroups.set(controllerName, []);
      }
      controllerGroups.get(controllerName)!.push({ path: pathUrl, pathItem });
    });
  });
  
  // Generate query keys factory
  const queryKeysLines: string[] = [
    `export const ${apiName}Keys = {`,
    `  all: ['${apiName}'] as const,`
  ];
  
  queryKeyGroups.forEach((group) => {
    const groupName = toCamelCase(group);
    queryKeysLines.push(
      `  ${groupName}: {`,
      `    all: () => [...${apiName}Keys.all, '${groupName}'] as const,`,
      `    lists: () => [...${apiName}Keys.${groupName}.all, 'list'] as const,`,
      `    list: (filters?: any) => [...${apiName}Keys.${groupName}.lists(), filters] as const,`,
      `    details: () => [...${apiName}Keys.${groupName}.all, 'detail'] as const,`,
      `    detail: (id: string | number) => [...${apiName}Keys.${groupName}.details(), id] as const,`,
      `  },`
    );
  });
  
  queryKeysLines.push(`};`);
  const queryKeys = queryKeysLines.join("\n");
  
  return { controllerGroups, queryKeys };
}

function generateHooksForController(
  endpoints: any[],
  apiName: string
): string {
  const hooks: string[] = [];
  
  // Generate hooks for each endpoint
  Object.entries(paths).forEach(([path, pathItem]: [string, any]) => {
    // GET endpoints -> useQuery
    if (pathItem.get) {
      const operation = pathItem.get;
      const operationName = getOperationName(path, "get", operation.operationId);
      const hookName = `use${toPascalCase(operationName)}`;
      const hasParams = hasPathParams(path);
      const pathParams = getPathParams(path);
      
      const queryKeyName = getQueryKeyName(path, operation.operationId);
      const cleanPath = path.replace(/^\//, "").split("/")[0];
      const resourceKey = toCamelCase(cleanPath);
      
      if (hasParams) {
        // Hook with path parameters
        const paramsType = pathParams.map(p => `${p}: string | number`).join(", ");
        hooks.push(`
/**
 * ${operation.summary || `GET ${path}`}
 * ${operation.description || ""}
 */
export function ${hookName}(
  { ${pathParams.join(", ")} }: { ${paramsType} },
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: ${apiName}Keys.${resourceKey}?.detail ? ${apiName}Keys.${resourceKey}.detail(${pathParams[0]}) : ['${apiName}', '${path}', { ${pathParams.join(", ")} }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('${path}' as any, {
        params: { path: { ${pathParams.join(", ")} } } as any,
      });
      if (error) throw error;
      return data;
    },
    ...options,
  });
}`);
      } else {
        // Hook without path parameters
        hooks.push(`
/**
 * ${operation.summary || `GET ${path}`}
 * ${operation.description || ""}
 */
export function ${hookName}(
  params?: any,
  options?: Omit<UseQueryOptions<any, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: ${apiName}Keys.${resourceKey}?.list ? ${apiName}Keys.${resourceKey}.list(params) : ['${apiName}', '${path}', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('${path}' as any, params ? { params } as any : undefined);
      if (error) throw error;
      return data;
    },
    ...options,
  });
}`);
      }
    }
    
    // POST endpoints -> useMutation
    if (pathItem.post) {
      const operation = pathItem.post;
      const operationName = getOperationName(path, "post", operation.operationId);
      const hookName = `use${toPascalCase(operationName)}`;
      const cleanPath = path.replace(/^\//, "").split("/")[0];
      const resourceKey = toCamelCase(cleanPath);
      
      hooks.push(`
/**
 * ${operation.summary || `POST ${path}`}
 * ${operation.description || ""}
 */
export function ${hookName}(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.POST('${path}' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ${apiName}Keys.${resourceKey}?.all ? ${apiName}Keys.${resourceKey}.all() : ['${apiName}', '${cleanPath}'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}`);
    }
    
    // PUT/PATCH endpoints -> useMutation
    ["put", "patch"].forEach((method) => {
      if (pathItem[method]) {
        const operation = pathItem[method];
        const operationName = getOperationName(path, method, operation.operationId);
        const hookName = `use${toPascalCase(operationName)}`;
        const hasParams = hasPathParams(path);
        const pathParams = getPathParams(path);
        const cleanPath = path.replace(/^\//, "").split("/")[0];
        const resourceKey = toCamelCase(cleanPath);
        
        if (hasParams) {
          const paramsType = pathParams.map(p => `${p}: string | number`).join(", ");
          hooks.push(`
/**
 * ${operation.summary || `${method.toUpperCase()} ${path}`}
 * ${operation.description || ""}
 */
export function ${hookName}(
  options?: UseMutationOptions<any, ErrorType, { ${paramsType}, body: any }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ ${pathParams.join(", ")}, body }) => {
      const { data, error } = await apiClient.${method.toUpperCase()}('${path}' as any, {
        params: { path: { ${pathParams.join(", ")} } } as any,
        body: body as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ${apiName}Keys.${resourceKey}?.all ? ${apiName}Keys.${resourceKey}.all() : ['${apiName}', '${cleanPath}'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}`);
        } else {
          hooks.push(`
/**
 * ${operation.summary || `${method.toUpperCase()} ${path}`}
 * ${operation.description || ""}
 */
export function ${hookName}(
  options?: UseMutationOptions<any, ErrorType, any>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: any) => {
      const { data, error } = await apiClient.${method.toUpperCase()}('${path}' as any, { body } as any);
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ${apiName}Keys.${resourceKey}?.all ? ${apiName}Keys.${resourceKey}.all() : ['${apiName}', '${cleanPath}'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}`);
        }
      }
    });
    
    // DELETE endpoints -> useMutation
    if (pathItem.delete) {
      const operation = pathItem.delete;
      const operationName = getOperationName(path, "delete", operation.operationId);
      const hookName = `use${toPascalCase(operationName)}`;
      const pathParams = getPathParams(path);
      const cleanPath = path.replace(/^\//, "").split("/")[0];
      const resourceKey = toCamelCase(cleanPath);
      
      if (pathParams.length > 0) {
        const paramsType = pathParams.map(p => `${p}: string | number`).join(", ");
        hooks.push(`
/**
 * ${operation.summary || `DELETE ${path}`}
 * ${operation.description || ""}
 */
export function ${hookName}(
  options?: UseMutationOptions<any, ErrorType, { ${paramsType} }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ ${pathParams.join(", ")} }) => {
      const { data, error } = await apiClient.DELETE('${path}' as any, {
        params: { path: { ${pathParams.join(", ")} } } as any,
      });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ${apiName}Keys.${resourceKey}?.all ? ${apiName}Keys.${resourceKey}.all() : ['${apiName}', '${cleanPath}'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  });
}`);
      }
    }
  });
  
  return {
    hooks: hooks.join("\n"),
    queryKeys,
  };
}

// ============================================
// Main Script
// ============================================

// Parse command line arguments
const args = process.argv.slice(2);
const swaggerUrl = args.find((arg) => arg.startsWith("--url="))?.split("=")[1];
const outputPath =
  args.find((arg) => arg.startsWith("--output="))?.split("=")[1] ||
  "./src/generated";
const apiName =
  args.find((arg) => arg.startsWith("--name="))?.split("=")[1] || "api";
const useReactQuery = !args.includes("--no-react-query");

if (!swaggerUrl) {
  console.error(`
Usage: tsx scripts/gen-api.ts --url=<swagger-url> [options]

Options:
  --url=<url>           Swagger/OpenAPI specification URL (required)
  --output=<path>       Output directory (default: ./src/generated)
  --name=<name>         API name (default: api)
  --no-react-query      Skip React Query hooks generation

Examples:
  tsx scripts/gen-api.ts --url=https://petstore.swagger.io/v2/swagger.json
  tsx scripts/gen-api.ts --url=https://api.example.com/swagger.json --output=./src/api --name=myapi
  tsx scripts/gen-api.ts --url=http://localhost:3000/api-docs --no-react-query
  `);
  process.exit(1);
}

async function main() {
  const projectRoot = path.join(__dirname, "..");
  const fullOutputPath = path.resolve(projectRoot, outputPath);
  const typesFile = path.join(fullOutputPath, `${apiName}.ts`);
  const hooksFile = path.join(fullOutputPath, `${apiName}-hooks.ts`);

  console.log("🚀 Starting API generation with openapi-typescript...");
  console.log(`📥 Swagger URL: ${swaggerUrl}`);
  console.log(`📤 Output path: ${fullOutputPath}`);
  console.log(`📝 API name: ${apiName}`);
  console.log(`🪝 React Query hooks: ${useReactQuery ? "Yes" : "No"}`);

  // Ensure output directory exists
  if (!fs.existsSync(fullOutputPath)) {
    fs.mkdirSync(fullOutputPath, { recursive: true });
    console.log(`✅ Created output directory: ${fullOutputPath}`);
  }

  // Create API client setup if it doesn't exist
  const apiClientPath = path.join(projectRoot, "src", "lib", "api-client.ts");
  const apiClientDir = path.dirname(apiClientPath);

  if (!fs.existsSync(apiClientDir)) {
    fs.mkdirSync(apiClientDir, { recursive: true });
  }

  if (!fs.existsSync(apiClientPath)) {
    const apiClientContent = `import createClient, { type Middleware } from 'openapi-fetch';
import type { paths } from '@/generated/${apiName}';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

// Auth middleware
const authMiddleware: Middleware = {
  async onRequest({ request }) {
    // Get token from localStorage, cookies, or your auth solution
    const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
    
    if (token) {
      request.headers.set('Authorization', \`Bearer \${token}\`);
    }
    
    return request;
  },
};

// Error handling middleware
const errorMiddleware: Middleware = {
  async onResponse({ response }) {
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: response.statusText }));
      console.error('API Error:', error);
      // You can add custom error handling here (toast notifications, etc.)
    }
    return response;
  },
};

// Create the API client
export const apiClient = createClient<paths>({
  baseUrl: API_BASE_URL,
});

// Register middleware
apiClient.use(authMiddleware);
apiClient.use(errorMiddleware);

export default apiClient;
`;

    fs.writeFileSync(apiClientPath, apiClientContent, "utf8");
    console.log(`✅ Created API client: ${apiClientPath}`);
  }

  // Generate TypeScript types from OpenAPI spec
  try {
    console.log("\n⚙️  Generating TypeScript types from OpenAPI spec...\n");
    execSync(
      `npx openapi-typescript "${swaggerUrl}" -o "${typesFile}"`,
      {
        cwd: projectRoot,
        stdio: "inherit",
      }
    );
    console.log(`✅ Generated types: ${typesFile}`);
  } catch (error) {
    console.error("\n❌ Error generating types:");
    console.error(error);
    process.exit(1);
  }

  // Generate React Query hooks if enabled
  if (useReactQuery) {
    console.log("\n⚙️  Generating React Query hooks...\n");
    
    try {
      // Fetch and parse OpenAPI spec
      const specResponse = await fetch(swaggerUrl!);
      const spec = await specResponse.json();
      
      // Generate hooks from paths
      const { hooks, queryKeys } = generateHooksFromSpec(spec, apiName);
    
    const hooksContent = `/**
 * React Query hooks for ${apiName} API
 * Auto-generated from OpenAPI spec: ${swaggerUrl}
 * Generated at: ${new Date().toISOString()}
 */

import { 
  useQuery, 
  useMutation, 
  useQueryClient,
  type UseQueryOptions,
  type UseMutationOptions,
} from '@tanstack/react-query';
import apiClient from '@/lib/api-client';
import type { paths } from './${apiName}';

// ============================================
// Query Keys Factory
// ============================================
${queryKeys}

// ============================================
// Type Helpers
// ============================================
type ErrorType = {
  message: string;
  status?: number;
};

// ============================================
// Generated Hooks
// ============================================
${hooks}

// Export the client for direct usage if needed
export { apiClient };
`;

      fs.writeFileSync(hooksFile, hooksContent, "utf8");
      console.log(`✅ Generated React Query hooks: ${hooksFile}`);
    } catch (error) {
      console.error("❌ Error generating React Query hooks:", error);
      console.log("⚠️  Continuing without hooks generation...");
    }
  }

  // Create index file for easier imports
  const indexPath = path.join(fullOutputPath, "index.ts");
  const indexContent = `export * from './${apiName}';
${useReactQuery ? `export * from './${apiName}-hooks';` : ''}
`;
  fs.writeFileSync(indexPath, indexContent, "utf8");
  console.log(`✅ Created index file: ${indexPath}`);

  console.log(`
🎉 Done! Your API types and hooks are ready to use.

📦 Import examples:
  import type { paths, components } from '@/generated/${apiName}';
  ${useReactQuery ? `import { useGetUsers, useCreateUser } from '@/generated/${apiName}-hooks';` : ''}
  import { apiClient } from '@/lib/api-client';

🔧 Direct API usage:
  const { data, error } = await apiClient.GET('/users');

${useReactQuery ? `🪝 React Query hooks:
  const { data, isLoading } = useGetUsers();
  const createUser = useCreateUser();

` : ''}📚 Documentation:
  - openapi-typescript: https://openapi-ts.pages.dev/
  - openapi-fetch: https://openapi-ts.pages.dev/openapi-fetch/
  ${useReactQuery ? '- React Query: https://tanstack.com/query/latest' : ''}

🔄 To regenerate:
  npm run gen:api -- --url=${swaggerUrl}
`);
}

// Run the main function
main().catch((error) => {
  console.error("❌ Fatal error:", error);
  process.exit(1);
});
