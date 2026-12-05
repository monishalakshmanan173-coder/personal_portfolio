const mysql = require("mysql2/promise");

let pool = null;

function readEnv(name) {
    const value = process.env[name];
    return typeof value === "string" ? value.trim() : undefined;
}

function buildDbConfig() {
    const host = readEnv("DB_HOST");
    const user = readEnv("DB_USER");
    const password = readEnv("DB_PASSWORD");
    const database = readEnv("DB_NAME");
    const rawPort = readEnv("DB_PORT");
    const rawSsl = readEnv("DB_SSL");
    const rawCa = readEnv("DB_SSL_CA");

    const missing = [];
    if (!host) missing.push("DB_HOST");
    if (!user) missing.push("DB_USER");
    if (password === undefined) missing.push("DB_PASSWORD");
    if (!database) missing.push("DB_NAME");

    if (missing.length > 0) {
        const err = new Error(`Missing required database environment variables: ${missing.join(", ")}`);
        err.code = "ERR_MISSING_DB_ENV";
        err.missing = missing;
        throw err;
    }

    const isLocalHost =
        host === "localhost" ||
        host === "127.0.0.1" ||
        host === "::1";

    const parsedPort = rawPort ? Number.parseInt(rawPort, 10) : NaN;
    const port = Number.isInteger(parsedPort) && parsedPort > 0
        ? parsedPort
        : (isLocalHost ? 3306 : 4000);

    let ssl;
    if (rawSsl === "false" || rawSsl === "0") {
        ssl = undefined;
    } else if (rawSsl === "true" || rawSsl === "1" || !isLocalHost) {
        ssl = {
            minVersion: "TLSv1.2",
            rejectUnauthorized: true
        };
        if (rawCa) {
            ssl.ca = rawCa.replace(/\\n/g, "\n");
        }
    }

    const isServerless = Boolean(process.env.VERCEL);

    return {
        config: {
            host,
            port,
            user,
            password,
            database,
            ...(ssl ? { ssl } : {}),
            waitForConnections: true,
            connectionLimit: isServerless ? 2 : 5,
            maxIdle: isServerless ? 2 : 5,
            idleTimeout: 60000,
            queueLimit: 0,
            enableKeepAlive: true,
            keepAliveInitialDelay: 0,
            connectTimeout: 10000
        },
        meta: {
            port,
            sslEnabled: Boolean(ssl),
            isLocalHost
        }
    };
}

/**
 * Return the shared mysql2/promise connection pool, creating it lazily.
 */
function getPool() {
    if (!pool) {
        const { config } = buildDbConfig();
        pool = mysql.createPool(config);
    }
    return pool;
}

/**
 * Execute a parameterized SQL statement using the shared pool.
 */
async function execute(sql, params = []) {
    return getPool().execute(sql, params);
}

/**
 * Return non-sensitive connection metadata (port, SSL status, locality).
 */
function getDbMetadata() {
    try {
        const { meta } = buildDbConfig();
        return { configured: true, ...meta };
    } catch (err) {
        return {
            configured: false,
            code: err.code || "ERR_DB_CONFIG",
            missing: err.missing || []
        };
    }
}

module.exports = {
    getPool,
    execute,
    getDbMetadata
};
