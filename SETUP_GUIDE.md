# How to Run GigFlow after Unzipping

Follow these steps to get the project running in VS Code.

## 1. Extract and Open
1.  **Unzip** the downloaded file (`GigFlow_Deploy.zip`) to a folder on your computer.
2.  Open **VS Code**.
3.  Go to **File > Open Folder...** and select the folder you just unzipped (e.g., `GigFlow`).

## 2. Install Dependencies
You need to install the libraries for both the backend (Server) and frontend (Client).

**Server:**
1.  Open a terminal in VS Code (`Ctrl+` ` ` `).
2.  Run:
    ```bash
    cd server
    npm install
    ```

**Client:**
1.  Click the `+` icon in the terminal to open a *new* terminal window (so you have two).
2.  Run:
    ```bash
    cd client
    npm install
    ```

## 3. Configuration (Environment Variables)
Check if the `.env` file exists in the `server` folder.
*   If it's there: Great!
*   If missing: Create a file named `.env` in the `server` folder and paste this:
    ```env
    PORT=5000
    MONGO_URI=mongodb://127.0.0.1:27017/gigflow
    JWT_SECRET=supersecretkey_gigflow_secure
    NODE_ENV=development
    CLIENT_URL=http://localhost:5173
    ```

## 4. Database
Make sure **MongoDB** is running on your machine.
*   If you have MongoDB Compass or a local service, just start it.
*   If using MongoDB Atlas, update the `MONGO_URI` in `.env` to your cloud connection string.

## 5. Run the Project
Now start both parts!

**Terminal 1 (Server):**
```bash
npm run dev
```
*You should see: "Server running on port 5000" and "MongoDB Connected"*

**Terminal 2 (Client):**
```bash
npm run dev
```
*You should see: "Local: http://localhost:5173"*

## 6. Access
Open your browser and visit: [http://localhost:5173](http://localhost:5173)
