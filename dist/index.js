"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const credential_providers_1 = require("@aws-sdk/credential-providers");
const promises_1 = require("node:timers/promises");
const app = (0, express_1.default)();
// Middleware
app.use(express_1.default.json());
function initializeAWSCredentials() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield (0, promises_1.setTimeout)(10000);
            const credentials = yield (0, credential_providers_1.fromNodeProviderChain)()();
            console.log('AWS credentials initialized successfully', credentials);
        }
        catch (error) {
            console.error('Failed to initialize AWS credentials:', error);
            throw error;
        }
    });
}
function setupRoutes() {
    // Health check route
    app.get('/health', (_req, res) => {
        res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
    });
    // Default route
    app.get('/', (_req, res) => {
        res.json({ message: 'Hello from Express' });
    });
}
function startServer() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            // Initialize AWS credentials first
            yield initializeAWSCredentials();
            // Setup routes
            setupRoutes();
            const port = Number(process.env.PORT) || 3000;
            if (require.main === module) {
                app.listen(port, () => {
                    console.log(`Server listening on http://localhost:${port}`);
                    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
                });
            }
        }
        catch (error) {
            console.error('Failed to start server:', error);
            process.exit(1);
        }
    });
}
// Error handling middleware
app.use((err, _req, res, _next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ error: 'Internal server error' });
});
// Start the server
startServer().then(() => console.log('Server started successfully'));
exports.default = app;
// import express from 'express'
// import { STSClient, GetCallerIdentityCommand } from '@aws-sdk/client-sts'
// import { SSMClient, GetParameterCommand } from '@aws-sdk/client-ssm'
// import { fromNodeProviderChain } from '@aws-sdk/credential-providers'
// const app = express()
// async function verifyCredentials(): Promise<void> {
//     try {
//         const region = process.env.AWS_REGION || 'us-east-1'
//         const credentials = fromNodeProviderChain()
//         console.log('🔍 Testing AWS credentials...')
//         // Test STS
//         const stsClient = new STSClient({ region, credentials })
//         const identity = await stsClient.send(new GetCallerIdentityCommand({}))
//         console.log('✅ CREDENTIALS WORKING:')
//         console.log(`   Account: ${identity.Account}`)
//         console.log(`   ARN: ${identity.Arn}`)
//         console.log(`   Region: ${region}`)
//         // Test SSM
//         const ssmClient = new SSMClient({ region, credentials })
//         await ssmClient.send(new GetParameterCommand({
//             Name: '/aws/service/ami-amazon-linux-latest/amzn2-ami-hvm-x86_64-gp2'
//         }))
//         console.log('✅ SSM ACCESS CONFIRMED')
//     } catch (error) {
//         const errorMessage = error instanceof Error ? error.message : String(error)
//         console.error('❌ CREDENTIAL FAILURE:', errorMessage)
//         console.error('Full error:', error)
//         throw error
//     }
// }
// async function startServer(): Promise<void> {
//     await verifyCredentials()
//     const port = Number(process.env.PORT) || 3000
//     app.listen(port, () => {
//         console.log(`✅ Server started on port ${port}`)
//     })
// }
// startServer()
// export default app
// import express from 'express'
// import { fromNodeProviderChain } from '@aws-sdk/credential-providers'
// import { setTimeout } from "node:timers/promises"
// const app = express()
// // Middleware
// app.use(express.json())
// async function initializeAWSCredentials(): Promise<void> {
//     try {
//         // await setTimeout(10000)
//         const credentials = await fromNodeProviderChain()()
//         console.log('AWS credentials initialized successfully', credentials)
//     } catch (error) {
//         const errorMessage = error instanceof Error ? error.message : String(error)
//         console.error('Failed to initialize AWS credentials:', errorMessage)
//         throw error
//     }
// }
// function setupRoutes(): void {
//     // Health check route
//     app.get('/health', (_req, res) => {
//         res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() })
//     })
//     // Default route
//     app.get('/', (_req, res) => {
//         res.json({ message: 'Hello from Express' })
//     })
// }
// async function startServer(): Promise<void> {
//     try {
//         // Initialize AWS credentials first
//         await initializeAWSCredentials()
//         // Setup routes
//         setupRoutes()
//         const port = Number(process.env.PORT) || 3000
//         if (require.main === module) {
//             app.listen(port, () => {
//                 console.log(`Server listening on http://localhost:${port}`)
//                 console.log(`Environment: ${process.env.NODE_ENV || 'development'}`)
//             })
//         }
//     } catch (error) {
//         const errorMessage = error instanceof Error ? error.message : String(error)
//         console.error('Failed to start server:', errorMessage)
//         process.exit(1)
//     }
// }
// // Error handling middleware
// app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
//     console.error('Unhandled error:', err)
//     res.status(500).json({ error: 'Internal server error' })
// })
// // Start the server
// startServer().then(() => console.log('Server started successfully'))
// export default app
// import express from 'express'
// const app = express()
// app.use(express.json())
// // Health check route
// app.get('/health', (_req, res) => {
//     res.status(200).json({ 
//         status: 'OK', 
//         timestamp: new Date().toISOString(),
//         environment: process.env.NODE_ENV || 'development'
//     })
// })
// // Default route
// app.get('/', (_req, res) => {
//     res.json({ message: 'Hello from Express - Server Running' })
// })
// const port = Number(process.env.PORT) || 3000
// app.listen(port, () => {
//     console.log(`✅ Server listening on port ${port}`)
//     console.log(`Environment variables available:`)
//     console.log(`- AWS_REGION: ${process.env.AWS_REGION}`)
//     console.log(`- AWS_DEFAULT_REGION: ${process.env.AWS_DEFAULT_REGION}`)
//     console.log(`- NODE_ENV: ${process.env.NODE_ENV}`)
// })
// export default app
// one more test code
//======================
// import express from 'express'
// import { SSMClient, GetParameterCommand, PutParameterCommand } from '@aws-sdk/client-ssm'
// const app = express()
// const ssm = new SSMClient({})
// app.use(express.json())
// // Get SSM parameter
// const getParam = async (name: string): Promise<string> => {
//     const command = new GetParameterCommand({ 
//         Name: name,
//         WithDecryption: true
//     })
//     const response = await ssm.send(command)
//     return response.Parameter?.Value || ''
// }
// // Health check route
// app.get('/health', (_req, res) => {
//     res.status(200).json({ 
//         status: 'OK', 
//         timestamp: new Date().toISOString(),
//         environment: process.env.NODE_ENV || 'development'
//     })
// })
// // Default route
// app.get('/', (_req, res) => {
//     res.json({ message: 'Hello from Express - Server Running' })
// })
// // SSM example route
// app.get('/config', async (_req, res) => {
//     try {
//         const dbUrl = await getParam('/myapp/database-url')
//         res.json({ dbUrl })
//     } catch (error) {
//         res.status(500).json({ error })
//     }
// })
// const port = Number(process.env.PORT) || 3000
// app.listen(port, () => {
//     console.log(`✅ Server listening on port ${port}`)
// })
// export default app
// ========================================================
// -- Working code -- // but we are using rotes here to call
//==========================================================
// import express from 'express'
// import { SSMClient, GetParameterCommand } from '@aws-sdk/client-ssm'
// const app = express()
// const ssm = new SSMClient({})
// app.use(express.json())
// // Get SSM parameter
// const getParam = async (name: string): Promise<string> => {
//     const command = new GetParameterCommand({ 
//         Name: name,
//         WithDecryption: true
//     })
//     const response = await ssm.send(command)
//     return response.Parameter?.Value || ''
// }
// // Health check route
// app.get('/health', (_req, res) => {
//     res.status(200).json({ 
//         status: 'OK', 
//         timestamp: new Date().toISOString(),
//         environment: process.env.NODE_ENV || 'development'
//     })
// })
// // Default route
// app.get('/', (_req, res) => {
//     res.json({ message: 'Hello from Express - Server Running' })
// })
// // SSM example route
// app.get('/config', async (_req, res) => {
//     try {
//         const dbUrl = await getParam('/myapp/database-url')
//         res.json({ dbUrl })
//     } catch (error) {
//         console.error('SSM Error:', error)
//         res.status(500).json({ 
//             error: error instanceof Error ? error.message : String(error),
//             stack: error instanceof Error ? error.stack : undefined
//         })
//     }
// })
// const port = Number(process.env.PORT) || 3000
// app.listen(port, () => {
//     console.log(`✅ Server listening on port ${port}`)
// })
// export default app
// ====================================
// ========Customer issue replicated again==============start
// import express from 'express'
// import { SSMClient, GetParameterCommand } from '@aws-sdk/client-ssm'
// const app = express()
// const ssm = new SSMClient({})
// app.use(express.json())
// // Store parameters globally
// let config: { [key: string]: string } = {}
// // Get SSM parameter
// const getParam = async (name: string): Promise<string> => {
//     try {
//         const command = new GetParameterCommand({ 
//             Name: name,
//             WithDecryption: true
//         })
//         const response = await ssm.send(command)
//         // console.log("response"response)
//         return response.Parameter?.Value || ''
//     } catch (error) {
//         console.warn(`Parameter ${name} not found, using empty string`, error)
//         return ''
//     }
// }
// // Load parameters at startup
// const loadConfig = async (): Promise<void> => {
//     try {
//         config.dbUrl = await getParam('/amplify/shared/d6e3q6yxjicry/asd')
//         console.log('✅ Configuration loaded, dbUrl:', config.dbUrl)
//         console.log('Config object:', JSON.stringify(config))
//     } catch (error) {
//         console.error('Failed to load configuration:', error)
//         throw error
//     }
// }
// // Health check route
// app.get('/health', (_req, res) => {
//     res.status(200).json({ 
//         status: 'OK', 
//         timestamp: new Date().toISOString(),
//         environment: process.env.NODE_ENV || 'development'
//     })
// })
// // Default route
// app.get('/', (_req, res) => {
//     res.json({ message: 'Hello from Express - Server Running' })
// })
// // SSM example route - now uses cached config
// app.get('/config', (_req, res) => {
//     res.json({ dbUrl: config.dbUrl })
// })
// // Start server with config loading
// const startServer = async (): Promise<void> => {
//     await loadConfig()
//     const port = Number(process.env.PORT) || 3000
//     app.listen(port, () => {
//         console.log(`✅ Server listening on port ${port}`)
//     })
// }
// startServer()
// export default app
// ========Customer issue replicated==============end
