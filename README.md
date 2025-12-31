# Architecture & Naming Conventions

To ensure this repository remains modular, conflict-free, and easy to maintain, we follow a strict "Soft Namespace" naming convention.

Since this is an Unlocked Package (and not a Managed Package), we do not have a hard namespace (like `my_ns__`). Instead, we use **Prefixes** to prevent collisions with standard Salesforce components or other installed packages.

## 1. Naming Strategy: The "Three-Letter" Rule

We use specific 3-letter prefixes to denote the *intent* of the component.

| Type | Prefix | Description | Example |
| :--- | :--- | :--- | :--- |
| **Generic UI** | `gen_` | Reusable, drag-and-drop UI components. | `gen_confirmationDialog` |
| **Utilities** | `utl_` | Pure logic/helper methods (JS). | `utl_logger`, `utl_string` |
etc..
---

## 2. Component Usage Guide

### A. Generic UI Components (`gen` Prefix)
These are "Dumb" components. They do not contain business logic. They simply take inputs (Attributes) and emit events.

* **Format:** `gen_` + `componentFunction`
* **Folder Name:** `gen-confirmation-dialog` (Kebab-case for folders is standard DX)
* **File Name:** `gen_confirmationDialog`
* **Usage in HTML:**
  ```html
  <c-gen_confirmation-dialog ...></c-gen_confirmation-dialog>

## 📂 Project Structure

This repository follows a feature-based directory structure using specific naming conventions (`gen`, `utl`, etc..) to avoid conflicts.

```text
sfdx-utility-commons/ (Repo Root)
│
├── sfdx-project.json
├── README.md                <-- Global Documentation
│
├── force-app/               <-- Shared Utilities & Base Code
│   └── main/default/
│       └── classes/
│           ├── UTL_Logger.cls
│           └── UTL_TestFactory.cls
│
├── features/                <-- Isolated Feature Modules
│   │
│   ├── gen-lookup/          <-- Generic Lookup Feature
│   │   ├── README.md        <-- Usage docs for Lookup
│   │   └── main/default/
│   │       ├── lwc/
│   │       │   ├── gen_lookup/         <-- Main Parent Component
│   │       │   └── gen_lookupItem/     <-- Child Helper Component
│   │       └── classes/
│   │           ├── GEN_LookupCtrl.cls     <-- Apex Controller
│   │           └── GEN_LookupCtrlTest.cls
│   │
│   └── gen-confirmation-dialog/
│       ├── README.md
│       └── main/default/
│           ├── lwc/
│           │   └── gen_confirmationDialog/
│           └── classes/
│               └── GEN_ConfirmationDialog.cls
