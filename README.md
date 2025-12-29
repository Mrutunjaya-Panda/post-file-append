# post-file-append

A simple **Node.js** project that receives data via an HTTP `POST` request and **appends it to a file**.

This is useful for logging or storing text sent from clients (e.g., from **Postman**) into a text file on the server.

## 🧪 Features

- Receive raw POST data
- Append incoming data to a file (`data.txt`)
- Easy to test using **Postman** or any HTTP client

## 🚀 Getting Started

### Prerequisites

Make sure you have **Node.js** and **npm** installed.

### Install Dependencies

```bash
1. npm install

2. Run the Server

```
📬 Test with Postman
```
1. Open Postman.

2. Select POST method.

3. Enter your endpoint URL (e.g., http://localhost:3000/your-route).

4. In Body, choose raw and text/plain.

5. Type some text(preferebly JSON) and send the request.

6. Check data.txt — your text should be appended there.

💡 When you POST raw text, make sure the content type matches (e.g., JSON text) so the server reads it correctly.

📁 How it works

Under the hood, the server listens for POST requests and writes incoming data to a file using file system utilities from Node.js, which will append content without deleting existing data. 
stackoverflow.com

```
📦 Project Structure
```
.
├── data.txt
├── package.json
├── server.js
└── README.md
```

## ⚠️ Note

The `upload_project` file/folder is **only for my Coding Ninjas project assignment submission**.

- It is **not required** for running or understanding this project.
- Please **ignore it while cloning or reviewing** the repository.
- It has **no impact** on the actual implementation or functionality.


🙌 License

Feel free to use and modify this project!
