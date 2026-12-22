interface ServerConfig {
  readonly host: string;      // Cannot be modified after creation
  readonly port?: number;     // Optional AND readonly
  environment: string;        // Required and mutable
  debugMode?: boolean;        // Optional and mutable
}

const prodConfig: ServerConfig = {
  host: "192.168.1.1",
  environment: "production",
  // 'port' and 'debugMode' can be omitted
};
console.log("Before edits:", { ...prodConfig });

// 1. Mutating allowed vs disallowed properties
prodConfig.environment = "staging"; // Allowed
prodConfig.debugMode = false;       // Allowed
// prodConfig.host = "10.0.0.1";    // Compile-time error: Cannot assign to 'host' because it is a read-only property
console.log("After edits:", prodConfig);

// 2. Handling Optional Properties safely
function startServer(config: ServerConfig): void {
  // Using Nullish Coalescing (??) to provide a fallback for undefined optional properties
  const activePort = config.port ?? 8080;
  const isDebug = config.debugMode ?? false;

  console.log("Raw config.port:", config.port, "| activePort:", activePort);
  console.log("Raw config.debugMode:", config.debugMode, "| isDebug:", isDebug);
  console.log(`Starting ${config.environment} server at ${config.host}:${activePort} (Debug: ${isDebug})`);
}

startServer(prodConfig);
