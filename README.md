# VOTE.OS - Web-Based Voting Management System

A robust, full-stack architecture engineered for section-based student elections. This system integrates a lightweight JavaScript frontend with a Spring Boot (Java) backend environment to provide an immutable, localized session state configuration.

---

## 🛠️ Tech Stack & Architecture
* **Frontend:** HTML5, CSS3 (Glassmorphism UI Framework), Vanilla JavaScript (Asynchronous Fetch API architecture)
* **Backend Framework:** Spring Boot 3.2.5 (Java REST API)
* **Build Automation & Dependency Manager:** Maven (`pom.xml`)
* **Embedded Server:** Apache Tomcat 10.1 (Running on Local Host Port `8080`)

---

## 📋 Project Requirements Mapping & Implementation

This system successfully achieves and demonstrates compliance with the project specifications outlined in the evaluation framework:

### 1. Architectural Setup & Routing (FR-1)
* Established an isolated, separate workspace environment decoupling the view layers from backend computation.
* Utilized native Spring Boot annotations (`@RestController`, `@RequestMapping`, `@CrossOrigin`) to bind communication seamlessly.

### 2. Organizer/Administrative Dashboard Configuration (FR-2 & FR-3)
* **Endpoint:** `POST /api/election/save`
* Supports dynamic entry configuration. Admins can safely save and commit updated candidate groupings, election structures, and set deadlines directly into the server context layout.

### 3. Real-Time Analytics & Voter Interface (FR-4)
* **Endpoint:** `GET /api/election/data`
* Serves as the real-time pipeline feeding live tally telemetry data back to the interface screen upon every browser view refresh.

### 4. Identity Checking & Balloting Integrity Context (FR-5 & FR-6)
* **Endpoint:** `POST /api/election/vote`
* Leverages an in-memory database footprint state tracking (`registeredVoters` footprint array) to record incoming Student UIDs. This enforces absolute single-vote security per session thread—preventing multiple ballot entries under the same credential profile.

### 5. System Reset Action Context
* **Endpoint:** `POST /api/election/reset`
* Triggers a total application context wipe, resetting the server memory tracking state containers cleanly back to factory default limits.

---

## 🔐 System Access & Login Guide

Once the system dashboard interface loads in the web browser, users can navigate and authenticate through the terminal portal using the following workflows:

### 1. For Organizer / Admin Dashboard Access
* **Role:** Election Administrator / Organizer
* **Access Step:** Click on the **"Organizer Dashboard"** or **"Admin"** portal link visible on the interface view.
* **Authentication Credentials:** * *Username:* `admin` *(or your configured admin user)*
  * *Password:* `admin123` *(or your project's default admin passcode)*
* **Privileges:** Grants access to input candidate entry structures, modify design colors, set election deadlines, monitor real-time voting analytics charts, and execute full system state resets.

### 2. For Student Users / Voters
* **Role:** Student Voter
* **Access Step:** Access the main landing window section labeled **"Voter Terminal"**.
* **Authentication Workflow:**
  * Enter a valid **Student ID** format (e.g., `244444`).
  * The frontend runtime script passes the identifier token over to the backend server architecture via the asynchronous handshake thread.
  * If the ID footprint has not yet voted, access to the interactive balloting digital sheet is unlocked. If the user profile has already cast a vote, the interface secures the process by blocking re-submission.

---

## 🚀 How to Run and Evaluate the Application

Follow these precise deployment steps to execute the system environment locally:

### Prerequisites
* **Java Development Kit:** JDK 17 or higher (Verified on OpenJDK 26 environment)
* **Integrated Development Environment:** IntelliJ IDEA / VS Code with Maven Extension

### Step-by-Step Launch Sequence

1. **Clone and Import Project:**
   Open the root repository directory inside IntelliJ IDEA. Ensure Maven successfully imports dependencies by verifying that the `pom.xml` file is completely loaded into the workspace cache index.

2. **Run the Spring Boot Backend Server:**
   Navigate to `src/main/java/com/mco/votingsystem/VotingSystemApplication.java` and click the **Run** button. Wait for the terminal interface console log message to display:
   ```text
   Tomcat started on port 8080 (http) with context path...
   Started VotingSystemApplication in X.XXX seconds
---

## 👥 Project Development Team

The development, refinement, and delivery of this information technology system context layout were completed by the following team members:

* **Britney Ashley Pinuela** 
* **Stephanie Pajanostan** 
* **Regine Comia** 
* **Richelle Ampuan**
* **Rain Michael Aguilando**
* **ElizaMae Quimbo**
* **Ailjohn Luna**
