# Planner App for AI App Builders

## Overview
A planner application designed to help users organize, plan, and manage the process of building applications using AI. The app integrates with the Cursor IDE, leveraging its logging and rule systems to provide context-aware planning and guidance.

## Goals
- Organize user ideas into virtual folders.
- Enable structured planning with PRD and rules files per idea.
- Integrate with Cursor IDE logs for context-aware assistance.
- Provide intelligent suggestions for tech stack and architecture.
- Detect and warn about circular reasoning and goal deviation in AI interactions.

### Offline First Behavior

- The application must be fully usable offline, except for sending and receiving messages with the AI, which require an internet connection.
- All user data—including chat history, PRDs, cursor rules folders, and context—must be stored locally on the user's device.
- Users should be able to view, edit, and organize their ideas, chats, and rules without an internet connection.
- Only the act of sending a message to the AI and receiving its response requires internet connectivity; all other features work offline.

## Features

### 1. Virtual Folders for Ideas
- Users can create virtual folders for each app idea.
- Each folder contains:
- Multiple chat sessions (conversations) about the idea.
- A PRD file for the idea.
- A "cursor rules" folder for storing rules and guidelines.

### 2. PRD and Rules Management

- The system automatically generates and updates PRD files and cursor rules files for each idea/folder.
- Updates to these files are proposed by the system and require user confirmation before being applied.
- Users can manually edit these files at any time, but do not need to manually create them.
- The system ensures that these files remain in sync with the latest conversations, decisions, and planning activities.

### 3. Chat Organization
- A chat can only be created inside a folder. Hence, every chat belongs to an idea.
- Chats are contextually linked to their parent idea.

## Future Features(Do not build right now.)

### 1. Cursor IDE Integration
- Access and utilize global logger rule setup in Cursor IDE.
- Fetch and use logs of all user-AI interactions for context.

### 2. Intelligent Assistance
- Suggest optimal tech stacks and architectures for each idea.
- Advise on potential pitfalls and risks for chosen technologies.
- Detect and alert on:
- Circular reasoning in AI conversations.
- Actions that deviate from the larger goal.

## Non-Functional Requirements

- **Maintainability:** Modular codebase, clear separation of concerns, well-documented.
- **Scalability:** Support for many ideas, chats, and rules without performance degradation.
- **Extensibility:** Easy to add new integrations (e.g., other IDEs, AI models).
- **Security:** User data and logs are handled securely and privately.

## Success Metrics

- Users can easily organize and manage multiple ideas and related conversations.
- Users receive actionable, context-aware suggestions and warnings.
- Integration with Cursor IDE logs is seamless and reliable.
- The system remains performant and maintainable as usage grows. 