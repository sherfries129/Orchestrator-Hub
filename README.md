# Orchestrator-Hub

An engine designed for managing complex systems involving agent-to-agent communication, real-time stream translation, and rigorous system configuration validation. Orchestrator-Hub serves as the central control plane for coordinating distributed agent operations and system configurations.

## Features

*   **Agent Communication Management:** Establishes robust pipelines for agent-to-agent communication using internal protocols (`src/core/agent_client_protocol.ts`) and real-time broadcast mechanisms (`src/core/hub_websockets.ts`).
*   **Real-Time Stream Translation:** Implements advanced capabilities for translating data streams and real-time data flowing between agents (`src/core/stream_translator.ts`, `src/core/stream_mapper_test.ts`).
*   **System Configuration Validation:** Provides tooling to validate system configurations, ensuring integrity and adherence to required standards (`src/utils/configuration_validation.ts`).
*   **Intelligent System Analysis:** Integrates functions for analyzing system states and evaluating operational status (`src/core/system_analysis.ts`, `src/core/mcp_server_definitions.ts`).
*   **In-Memory Task Store:** Maintains an efficient, low-latency store for tracking distributed tasks and agent activities (`src/core/in_memory_task_store.ts`).
*   **Extended Interface Capabilities:** Provides a rich user interface for monitoring and controlling system settings, including navigation layouts, detail views, feedback (rating), and media packs (`src/ui/` components).
*   **Network Services:** Handles external communications and agent discovery through a dedicated HTTP client service and agent OS testing routines.

## Setup

The Orchestrator-Hub is primarily designed for backend orchestration. Development and local testing environments may require configuring necessary environment variables and handling specialized paths (e.g., Electron paths).

**Prerequisites:**

*   Node.js Environment
*   Rust/Cargo Environment (for the core engine)

**Installation Steps:**

1.  Clone the repository:
    ```bash
    git clone https://github.com/sherfries129/Orchestrator-Hub.git
    cd Orchestrator-Hub
    ```
2.  Configure environment variables as necessary in the appropriate config files (e.g., `livecodes_config.ts`).
3.  Compile and run the system core:
    ```bash
    cargo build
    ```

## Usage

The core functionality revolves around defining agent communication protocols and leveraging the hub to coordinate task execution and data streams:

1.  **Communication Setup:** Define agent communication protocols via `src/core/agent_client_protocol.ts` and utilize the WebSocket hub (`src/core/hub_websockets.ts`) for live agent-to-agent messaging.
2.  **Stream Processing:** Deploy the `stream_translator` and `stream_mapper` functionalities to ensure data transmitted over real-time channels is seamlessly translated between disparate agent formats.
3.  **Configuration and State Management:** Use the validation routines and in-memory stores (`src/utils/configuration_validation.ts`, `src/core/in_memory_task_store.ts`) to govern system states and configuration updates.
4.  **UI Interaction:** Use the provided UI components (e.g., elements in `src/ui/`) to monitor system analysis (`src/core/system_analysis.ts`) and manage task flows visually.