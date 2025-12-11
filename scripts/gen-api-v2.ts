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

function toKebabCase(str: string): string {
  return str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase();
}

function getOperationName(path: string, method: string, operationId?: string): string {
  if (operationId) {
    return toCamelCase(operationId);
  }
  
  // Use full path to generate unique name
  const cleanPath = path.replace(/^\//, "").replace(/\/$/, "");
  const parts = cleanPath.split("/");
  
  // Filter out parameter placeholders but keep meaningful parts
  const meaningfulParts = parts
    .map(part => part.startsWith("{") ? "" : part)
    .filter(Boolean);
  
  // If we have meaningful parts, use them all
  if (meaningfulParts.length > 0) {
    return toCamelCase(`${method}-${meaningfulParts.join("-")}`);
  }
  
  // Fallback: use full path including params
  return toCamelCase(`${method}-${parts.join("-")}`);
}

function hasPathParams(path: string): boolean {
  return path.includes("{");
}

function getPathParams(path: string): string[] {
  const matches = path.match(/\{([^}]+)\}/g);
  return matches ? matches.map((m) => m.slice(1, -1)) : [];
}

function generateQueryKeys(spec: any, apiName: string): string {
  const paths = spec.paths || {};
  const queryKeyGroups = new Set<string>();
  
  Object.keys(paths).forEach((pathUrl) => {
    const cleanPath = pathUrl.replace(/^\//, "").replace(/\/$/, "");
    const parts = cleanPath.split("/").filter((p) => !p.startsWith("{"));
    if (parts.length > 0) {
      queryKeyGroups.add(parts[0]);
    }
  });
  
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
  return queryKeysLines.join("\n");
}

function groupEndpointsByTag(spec: any): Map<string, any[]> {
  const paths = spec.paths || {};
  const controllerGroups = new Map<string, any[]>();
  
  Object.entries(paths).forEach(([pathUrl, pathItem]: [string, any]) => {
    const cleanPath = pathUrl.replace(/^\//, "").replace(/\/$/, "");
    const parts = cleanPath.split("/").filter((p) => !p.startsWith("{"));
    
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
  
  return controllerGroups;
}

function generateTypesForEndpoint(
  pathUrl: string,
  pathItem: any,
  method: string
): { typeName: string; responseType: string; bodyType?: string } | null {
  const operation = pathItem[method];
  if (!operation) return null;
  
  const operationName = getOperationName(pathUrl, method, operation.operationId);
  const typeName = toPascalCase(operationName);
  
  const pathType = `paths['${pathUrl}']`;
  const methodType = `${pathType}['${method}']`;
  
  const responseType = `${methodType} extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : unknown`;
  
  let bodyType: string | undefined;
  if (['post', 'put', 'patch'].includes(method)) {
    bodyType = `${methodType} extends { requestBody: { content: { 'application/json': infer T } } } ? T : never`;
  }
  
  return { typeName, responseType, bodyType };
}

function generateHookForEndpoint(
  pathUrl: string,
  pathItem: any,
  method: string,
  apiName: string
): string | null {
  const operation = pathItem[method];
  if (!operation) return null;
  
  const operationName = getOperationName(pathUrl, method, operation.operationId);
  const hookName = `use${toPascalCase(operationName)}`;
  const hasParams = hasPathParams(pathUrl);
  const pathParams = getPathParams(pathUrl);
  const cleanPath = pathUrl.replace(/^\//, "").split("/")[0];
  const resourceKey = toCamelCase(cleanPath);
  
  // Get actual schema names from response/body
  const responseSchema = operation.responses?.['200']?.content?.['application/json']?.schema;
  const responseType = getSchemaNameFromRef(responseSchema) || 'unknown';
  const bodySchema = operation.requestBody?.content?.['application/json']?.schema;
  const bodyType = getSchemaNameFromRef(bodySchema);
  
  // Type helpers for this specific path
  const pathType = `paths['${pathUrl}']`;
  const methodType = `${pathType}['${method}']`;
  
  if (method === 'get') {
    if (hasParams) {
      const paramsType = pathParams.map(p => `${p}: string | number`).join(", ");
      return `
/**
 * ${operation.summary || `GET ${pathUrl}`}
 * ${operation.description || ""}
 */
export function ${hookName}(
  { ${pathParams.join(", ")} }: { ${paramsType} },
  options?: Omit<UseQueryOptions<Types.${responseType}, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: ${apiName}Keys.${resourceKey}?.detail ? ${apiName}Keys.${resourceKey}.detail(${pathParams[0]}) : ['${apiName}', '${pathUrl}', { ${pathParams.join(", ")} }],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('${pathUrl}', {
        params: { path: { ${pathParams.join(", ")} } },
      });
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.${responseType}, ErrorType>>;
}`;
    } else {
      return `
/**
 * ${operation.summary || `GET ${pathUrl}`}
 * ${operation.description || ""}
 */
export function ${hookName}(
  params?: Record<string, any>,
  options?: Omit<UseQueryOptions<Types.${responseType}, ErrorType>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: ${apiName}Keys.${resourceKey}?.list ? ${apiName}Keys.${resourceKey}.list(params) : ['${apiName}', '${pathUrl}', params],
    queryFn: async () => {
      const { data, error } = await apiClient.GET('${pathUrl}', params ? { params } : undefined);
      if (error) throw error;
      return data;
    },
    ...options,
  }) as ReturnType<typeof useQuery<Types.${responseType}, ErrorType>>;
}`;
    }
  } else if (method === 'post') {
    const bodyTypeName = bodyType || 'any';
    return `
/**
 * ${operation.summary || `POST ${pathUrl}`}
 * ${operation.description || ""}
 */
export function ${hookName}(
  options?: UseMutationOptions<Types.${responseType}, ErrorType, Types.${bodyTypeName}>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.${bodyTypeName}) => {
      const { data, error } = await apiClient.POST('${pathUrl}', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ${apiName}Keys.${resourceKey}?.all ? ${apiName}Keys.${resourceKey}.all() : ['${apiName}', '${cleanPath}'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.${responseType}, ErrorType, Types.${bodyTypeName}>>;
}`;
  } else if (method === 'put' || method === 'patch') {
    const bodyTypeName = bodyType || 'any';
    if (hasParams) {
      const paramsType = pathParams.map(p => `${p}: string | number`).join(", ");
      return `
/**
 * ${operation.summary || `${method.toUpperCase()} ${pathUrl}`}
 * ${operation.description || ""}
 */
export function ${hookName}(
  options?: UseMutationOptions<Types.${responseType}, ErrorType, { ${paramsType}, body: Types.${bodyTypeName} }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ ${pathParams.join(", ")}, body }) => {
      const { data, error } = await apiClient.${method.toUpperCase()}('${pathUrl}', {
        params: { path: { ${pathParams.join(", ")} } },
        body,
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
}`;
    } else {
      return `
/**
 * ${operation.summary || `${method.toUpperCase()} ${pathUrl}`}
 * ${operation.description || ""}
 */
export function ${hookName}(
  options?: UseMutationOptions<Types.${responseType}, ErrorType, Types.${bodyTypeName}>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (body: Types.${bodyTypeName}) => {
      const { data, error } = await apiClient.${method.toUpperCase()}('${pathUrl}', { body });
      if (error) throw error;
      return data;
    },
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ${apiName}Keys.${resourceKey}?.all ? ${apiName}Keys.${resourceKey}.all() : ['${apiName}', '${cleanPath}'] });
      options?.onSuccess?.(...args);
    },
    ...options,
  }) as ReturnType<typeof useMutation<Types.${responseType}, ErrorType, Types.${bodyTypeName}>>;
}`;
    }
  } else if (method === 'delete') {
    if (pathParams.length > 0) {
      const paramsType = pathParams.map(p => `${p}: string | number`).join(", ");
      return `
/**
 * ${operation.summary || `DELETE ${pathUrl}`}
 * ${operation.description || ""}
 */
export function ${hookName}(
  options?: UseMutationOptions<Types.${responseType}, ErrorType, { ${paramsType} }>
) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ ${pathParams.join(", ")} }) => {
      const { data, error } = await apiClient.DELETE('${pathUrl}', {
        params: { path: { ${pathParams.join(", ")} } },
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
}`;
    }
  }
  
  return null;
}

function extractSchemaReferences(operation: any): Set<string> {
  const schemaRefs = new Set<string>();
  
  // Extract from response
  if (operation.responses?.['200']?.content?.['application/json']?.schema) {
    const schema = operation.responses['200'].content['application/json'].schema;
    extractRefsFromSchema(schema, schemaRefs);
  }
  
  // Extract from request body
  if (operation.requestBody?.content?.['application/json']?.schema) {
    const schema = operation.requestBody.content['application/json'].schema;
    extractRefsFromSchema(schema, schemaRefs);
  }
  
  return schemaRefs;
}

function extractRefsFromSchema(schema: any, refs: Set<string>): void {
  if (!schema) return;
  
  if (schema.$ref) {
    const refName = schema.$ref.split('/').pop();
    if (refName) refs.add(refName);
  }
  
  if (schema.items) {
    extractRefsFromSchema(schema.items, refs);
  }
  
  if (schema.properties) {
    Object.values(schema.properties).forEach((prop: any) => {
      extractRefsFromSchema(prop, refs);
    });
  }
  
  if (schema.allOf) {
    schema.allOf.forEach((s: any) => extractRefsFromSchema(s, refs));
  }
  
  if (schema.oneOf) {
    schema.oneOf.forEach((s: any) => extractRefsFromSchema(s, refs));
  }
  
  if (schema.anyOf) {
    schema.anyOf.forEach((s: any) => extractRefsFromSchema(s, refs));
  }
}

function extractAllDependencies(schemaName: string, allSchemas: any, visited = new Set<string>()): Set<string> {
  if (visited.has(schemaName)) return visited;
  visited.add(schemaName);
  
  const schema = allSchemas[schemaName];
  if (!schema) return visited;
  
  const refs = new Set<string>();
  extractRefsFromSchema(schema, refs);
  
  refs.forEach(refName => {
    if (!visited.has(refName)) {
      extractAllDependencies(refName, allSchemas, visited);
    }
  });
  
  return visited;
}

function convertSchemaToTypeScript(schema: any, schemaName: string, allSchemas: any, indent = 0): string {
  const ind = '  '.repeat(indent);
  
  if (!schema) return 'unknown';
  
  // Handle $ref
  if (schema.$ref) {
    return schema.$ref.split('/').pop() || 'unknown';
  }
  
  // Handle array
  if (schema.type === 'array') {
    if (schema.items) {
      const itemType = convertSchemaToTypeScript(schema.items, schemaName, allSchemas, indent);
      return `Array<${itemType}>`;
    }
    return 'Array<unknown>';
  }
  
  // Handle object
  if (schema.type === 'object' || schema.properties) {
    const props = schema.properties || {};
    const required = schema.required || [];
    const propStrings = Object.entries(props).map(([key, value]: [string, any]) => {
      const isRequired = required.includes(key);
      const propType = convertSchemaToTypeScript(value, key, allSchemas, indent + 1);
      const description = value.description ? `\n${ind}  /** ${value.description} */` : '';
      const format = value.format ? ` Format: ${value.format}` : '';
      const comment = description || (format ? `\n${ind}  /**${format} */` : '');
      return `${comment}\n${ind}  ${key}${isRequired ? '' : '?'}: ${propType};`;
    });
    
    if (propStrings.length === 0) return 'Record<string, unknown>';
    return `{\n${propStrings.join('\n')}\n${ind}}`;
  }
  
  // Handle primitive types
  if (schema.type === 'string') return schema.enum ? `'${schema.enum.join("' | '")}'` : 'string';
  if (schema.type === 'number' || schema.type === 'integer') return 'number';
  if (schema.type === 'boolean') return 'boolean';
  if (schema.type === 'null') return 'null';
  
  // Handle nullable
  if (schema.nullable) {
    const baseType = convertSchemaToTypeScript({ ...schema, nullable: undefined }, schemaName, allSchemas, indent);
    return `${baseType} | null`;
  }
  
  return 'unknown';
}

function getSchemaNameFromRef(schema: any): string | null {
  if (schema?.$ref) {
    return schema.$ref.split('/').pop() || null;
  }
  if (schema?.type === 'array' && schema.items?.$ref) {
    return schema.items.$ref.split('/').pop() || null;
  }
  return null;
}

function generateTypesForController(
  controllerName: string,
  endpoints: any[],
  apiName: string,
  spec: any
): string {
  const schemaRefs = new Set<string>();
  const allSchemas = spec.components?.schemas || {};
  
  // Deduplicate endpoints by path
  const uniqueEndpoints = new Map<string, any>();
  endpoints.forEach(({ path: pathUrl, pathItem }) => {
    if (!uniqueEndpoints.has(pathUrl)) {
      uniqueEndpoints.set(pathUrl, pathItem);
    }
  });
  
  uniqueEndpoints.forEach((pathItem, pathUrl) => {
    ['get', 'post', 'put', 'patch', 'delete'].forEach((method) => {
      const operation = pathItem[method];
      if (!operation) return;
      
      // Extract schema references and all their dependencies
      const refs = extractSchemaReferences(operation);
      refs.forEach(ref => {
        // Get all dependencies recursively
        const allDeps = extractAllDependencies(ref, allSchemas);
        allDeps.forEach(dep => schemaRefs.add(dep));
      });
    });
  });
  
  // Generate actual schema type definitions (not re-exports)
  const schemaTypes = Array.from(schemaRefs)
    .sort()
    .filter(schemaName => allSchemas[schemaName])
    .map(schemaName => {
      const schema = allSchemas[schemaName];
      const typeDefinition = convertSchemaToTypeScript(schema, schemaName, allSchemas);
      return `/**
 * ${schemaName} from OpenAPI components.schemas
 */
export type ${schemaName} = ${typeDefinition};`;
    })
    .join('\n\n');
  
  const fileContent = `/**
 * ${controllerName} Types
 * Auto-generated TypeScript types from OpenAPI spec
 * 
 * These types are extracted from the OpenAPI specification and can be used
 * directly in your application code for type safety.
 */

${schemaTypes}
`;
  
  return fileContent;
}

function generateHooksForController(
  controllerName: string,
  endpoints: any[],
  apiName: string
): string {
  const hooks: string[] = [];
  const hookNames = new Map<string, number>(); // Track hook names and their count
  
  // Deduplicate endpoints by path
  const uniqueEndpoints = new Map<string, any>();
  endpoints.forEach(({ path: pathUrl, pathItem }) => {
    if (!uniqueEndpoints.has(pathUrl)) {
      uniqueEndpoints.set(pathUrl, pathItem);
    }
  });
  
  uniqueEndpoints.forEach((pathItem, pathUrl) => {
    ['get', 'post', 'put', 'patch', 'delete'].forEach((method) => {
      let hook = generateHookForEndpoint(pathUrl, pathItem, method, apiName);
      if (hook) {
        // Extract hook name to check for duplicates
        const hookNameMatch = hook.match(/export function (use\w+)/);
        if (hookNameMatch) {
          const originalHookName = hookNameMatch[1];
          
          // Check if hook name already exists
          if (hookNames.has(originalHookName)) {
            const count = hookNames.get(originalHookName)! + 1;
            hookNames.set(originalHookName, count);
            
            // Generate unique name with suffix
            const newHookName = `${originalHookName}${count}`;
            hook = hook.replace(
              `export function ${originalHookName}(`,
              `export function ${newHookName}(`
            );
            console.warn(`⚠️  Warning: Duplicate hook "${originalHookName}" renamed to "${newHookName}" for ${method.toUpperCase()} ${pathUrl}`);
          } else {
            hookNames.set(originalHookName, 1);
          }
        }
        hooks.push(hook);
      }
    });
  });
  
  const kebabController = toKebabCase(controllerName);
  const fileContent = `/**
 * ${controllerName} Controller Hooks
 * Auto-generated React Query hooks
 */

import { 
  useQuery, 
  useMutation, 
  useQueryClient,
  type UseQueryOptions,
  type UseMutationOptions,
} from '@tanstack/react-query';
import { apiClient } from '../api-client';
import { ${apiName}Keys } from '../query-keys';
import type * as Types from '../types/${kebabController}';

type ErrorType = {
  message: string;
  status?: number;
};

${hooks.join("\n")}
`;
  
  return fileContent;
}

// ============================================
// Main Script
// ============================================

const args = process.argv.slice(2);
const swaggerUrl = args.find((arg) => arg.startsWith("--url="))?.split("=")[1];
const outputPath =
  args.find((arg) => arg.startsWith("--output="))?.split("=")[1] ||
  "./src/generated";
const apiName =
  args.find((arg) => arg.startsWith("--name="))?.split("=")[1] || "api";
const useReactQuery = !args.includes("--no-react-query");
const splitByController = !args.includes("--no-split");

if (!swaggerUrl) {
  console.error(`
Usage: tsx scripts/gen-api-v2.ts --url=<swagger-url> [options]

Options:
  --url=<url>           Swagger/OpenAPI specification URL (required)
  --output=<path>       Output directory (default: ./src/generated)
  --name=<name>         API name (default: api)
  --no-react-query      Skip React Query hooks generation
  --no-split            Generate all hooks in one file (default: split by controller)

Examples:
  tsx scripts/gen-api-v2.ts --url=https://petstore3.swagger.io/api/v3/openapi.json
  tsx scripts/gen-api-v2.ts --url=https://api.example.com/swagger.json --output=./src/api
  tsx scripts/gen-api-v2.ts --url=http://localhost:3000/api-docs --no-split
  `);
  process.exit(1);
}

async function main() {
  const projectRoot = path.join(__dirname, "..");
  const fullOutputPath = path.resolve(projectRoot, outputPath);
  const typesFile = path.join(fullOutputPath, `${apiName}.ts`);
  const hooksDir = path.join(fullOutputPath, "hooks");

  console.log("🚀 Starting API generation...");
  console.log(`📥 Swagger URL: ${swaggerUrl}`);
  console.log(`📤 Output path: ${fullOutputPath}`);
  console.log(`📝 API name: ${apiName}`);
  console.log(`🪝 React Query hooks: ${useReactQuery ? "Yes" : "No"}`);
  console.log(`📁 Split by controller: ${splitByController ? "Yes" : "No"}`);

  // Ensure output directory exists
  if (!fs.existsSync(fullOutputPath)) {
    fs.mkdirSync(fullOutputPath, { recursive: true });
    console.log(`✅ Created output directory: ${fullOutputPath}`);
  }

  // Create API client in the output directory
  const apiClientPath = path.join(fullOutputPath, "api-client.ts");

  const apiClientContent = `/**
 * API Client
 * Configured openapi-fetch client with middleware
 */

import createClient, { type Middleware } from 'openapi-fetch';
import type { paths } from './${apiName}';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

const authMiddleware: Middleware = {
  async onRequest({ request }) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
    if (token) {
      request.headers.set('Authorization', \`Bearer \${token}\`);
    }
    return request;
  },
};

const errorMiddleware: Middleware = {
  async onResponse({ response }) {
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: response.statusText }));
      console.error('API Error:', error);
    }
    return response;
  },
};

export const apiClient = createClient<paths>({
  baseUrl: API_BASE_URL,
});

apiClient.use(authMiddleware);
apiClient.use(errorMiddleware);

export default apiClient;
`;

  fs.writeFileSync(apiClientPath, apiClientContent, "utf8");
  console.log(`✅ Created API client: ${apiClientPath}`);

  // Generate TypeScript types
  try {
    console.log("\n⚙️  Generating TypeScript types...\n");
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

  // Generate React Query hooks
  if (useReactQuery) {
    console.log("\n⚙️  Generating React Query hooks...\n");
    
    try {
      let spec: any;
      
      // Check if URL is a local file path
      if (swaggerUrl!.startsWith('./') || swaggerUrl!.startsWith('../') || swaggerUrl!.startsWith('/')) {
        console.log(`📖 Reading local file: ${swaggerUrl}`);
        const localPath = path.resolve(projectRoot, swaggerUrl!);
        const fileContent = fs.readFileSync(localPath, 'utf8');
        spec = JSON.parse(fileContent);
      } else {
        console.log(`📥 Fetching from URL: ${swaggerUrl}`);
        const specResponse = await fetch(swaggerUrl!);
        spec = await specResponse.json();
      }
      
      // Generate query keys
      const queryKeys = generateQueryKeys(spec, apiName);
      const queryKeysFile = path.join(fullOutputPath, "query-keys.ts");
      
      const queryKeysContent = `/**
 * Query Keys Factory
 * Auto-generated from OpenAPI spec
 */

${queryKeys}
`;
      
      fs.writeFileSync(queryKeysFile, queryKeysContent, "utf8");
      console.log(`✅ Generated query keys: ${queryKeysFile}`);
      
      if (splitByController) {
        // Group endpoints by tag and create separate files
        const controllerGroups = groupEndpointsByTag(spec);
        
        if (!fs.existsSync(hooksDir)) {
          fs.mkdirSync(hooksDir, { recursive: true });
        }
        
        const typesDir = path.join(fullOutputPath, "types");
        if (!fs.existsSync(typesDir)) {
          fs.mkdirSync(typesDir, { recursive: true });
        }
        
        const indexExports: string[] = [];
        indexExports.push(`export * from './query-keys';`);
        
        controllerGroups.forEach((endpoints, controllerName) => {
          // Generate types file
          const controllerTypes = generateTypesForController(controllerName, endpoints, apiName, spec);
          const typesFileName = `${toKebabCase(controllerName)}.ts`;
          const typesFilePath = path.join(typesDir, typesFileName);
          
          fs.writeFileSync(typesFilePath, controllerTypes, "utf8");
          console.log(`✅ Generated types for ${controllerName}: ${typesFilePath}`);
          
          // Generate hooks file
          const controllerHooks = generateHooksForController(controllerName, endpoints, apiName);
          const fileName = `${toKebabCase(controllerName)}.ts`;
          const filePath = path.join(hooksDir, fileName);
          
          fs.writeFileSync(filePath, controllerHooks, "utf8");
          console.log(`✅ Generated hooks for ${controllerName}: ${filePath}`);
          
          indexExports.push(`export * from './hooks/${toKebabCase(controllerName)}';`);
        });
        
        // Create index file
        const indexPath = path.join(fullOutputPath, "index.ts");
        const indexContent = `export * from './${apiName}';\n${indexExports.join('\n')}\n`;
        fs.writeFileSync(indexPath, indexContent, "utf8");
        console.log(`✅ Created index file: ${indexPath}`);
        
        console.log(`\n🎉 Generated ${controllerGroups.size} controller files with types!`);
      } else {
        // Generate single file with all hooks
        const controllerGroups = groupEndpointsByTag(spec);
        const allHooks: string[] = [];
        
        controllerGroups.forEach((endpoints, controllerName) => {
          allHooks.push(`\n// ============================================`);
          allHooks.push(`// ${controllerName} Controller`);
          allHooks.push(`// ============================================\n`);
          
          endpoints.forEach(({ path: pathUrl, pathItem }) => {
            ['get', 'post', 'put', 'patch', 'delete'].forEach((method) => {
              const hook = generateHookForEndpoint(pathUrl, pathItem, method, apiName);
              if (hook) {
                allHooks.push(hook);
              }
            });
          });
        });
        
        const hooksFile = path.join(fullOutputPath, `${apiName}-hooks.ts`);
        const hooksContent = `/**
 * React Query hooks for ${apiName} API
 * Auto-generated from OpenAPI spec
 */

import { 
  useQuery, 
  useMutation, 
  useQueryClient,
  type UseQueryOptions,
  type UseMutationOptions,
} from '@tanstack/react-query';
import apiClient from '@/lib/api-client';
import { ${apiName}Keys } from './query-keys';

type ErrorType = {
  message: string;
  status?: number;
};

${allHooks.join("\n")}

export { apiClient };
`;
        
        fs.writeFileSync(hooksFile, hooksContent, "utf8");
        console.log(`✅ Generated hooks: ${hooksFile}`);
        
        // Create index file
        const indexPath = path.join(fullOutputPath, "index.ts");
        const indexContent = `export * from './${apiName}';\nexport * from './query-keys';\nexport * from './${apiName}-hooks';\n`;
        fs.writeFileSync(indexPath, indexContent, "utf8");
        console.log(`✅ Created index file: ${indexPath}`);
      }
      
    } catch (error) {
      console.error("❌ Error generating React Query hooks:", error);
      console.log("⚠️  Continuing without hooks generation...");
    }
  }

  console.log(`
🎉 Done! Your API is ready to use.

📦 Import examples:
  ${splitByController 
    ? `import { useGetPet, useCreatePet } from '@/generated/hooks/pet';`
    : `import { useGetPet, useCreatePet } from '@/generated/${apiName}-hooks';`}
  import { ${apiName}Keys } from '@/generated/query-keys';
  import { apiClient } from '@/lib/api-client';

🔄 To regenerate:
  npm run gen:api -- --url=${swaggerUrl}
`);
}

main().catch((error) => {
  console.error("❌ Fatal error:", error);
  process.exit(1);
});
