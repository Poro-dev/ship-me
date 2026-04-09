# ShipMe MCP Server

An MCP (Model Context Protocol) server that enables AI assistants to deploy projects, manage secrets, and check infrastructure status.

---

## Overview

ShipMe is an MCP tool that gives AI assistants (like Claude Code) the ability to deploy web projects with a single command. It handles GitHub repo creation, code pushing, hosting setup, and deployment — giving the user a live URL.

---

## Tools

### 1. `shipme_deploy`

**Purpose:** Deploy the current project. Creates a GitHub repo (if needed), pushes code, creates a hosting project (if needed), and deploys. The user gets a live URL.

**When to use:** When the user says things like "put this online", "deploy this", "make this live", "ship it".

**Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `project_dir` | string | No | Path to the project directory. Defaults to current working directory. |
| `project_name` | string | No | Name for the project. Defaults to the folder name. |

---

### 2. `shipme_set_secret`

**Purpose:** Set a secret or configuration value for the project. Stores it securely so the app can use it when running online.

**When to use:** When the app needs an API key, database URL, or any environment variable.

**Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `key` | string | Yes | The variable name (e.g. `GOOGLE_API_KEY`) |
| `value` | string | Yes | The value to set |
| `project_dir` | string | No | Path to the project directory. |
| `description` | string | No | Plain-language description of what this is for |

---

### 3. `shipme_status`

**Purpose:** Check the infrastructure status of the current project — hosting, database, domain, secrets.

**When to use:** To see what has been set up and what is live.

**Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `project_dir` | string | No | Path to the project directory. Defaults to current working directory. |

---

## Typical Workflow

1. **Build** the project locally
2. **Set secrets** (`shipme_set_secret`) for any API keys or env vars the app needs
3. **Deploy** (`shipme_deploy`) — ShipMe handles GitHub + hosting automatically
4. **Check status** (`shipme_status`) to verify everything is live

---

## Integration

ShipMe runs as an MCP server that AI assistants connect to. It exposes the three tools above via the MCP protocol, allowing any MCP-compatible client (Claude Code, etc.) to deploy projects conversationally.
