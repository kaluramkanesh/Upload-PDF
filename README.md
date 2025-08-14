# PDF Upload API (Node.js / Express / MongoDB)

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env` and set your environment variables.

### 3. Start the server
```bash
npm start
```

---

## API Endpoints

### Authentication

**Register User**
```bash
curl --location 'http://localhost:8000/api/v1/user/register' \
--header 'Content-Type: application/json' \
--data-raw '{
    "name": "kaluram",
    "email": "kaluramkanesh@126gmail.com",
    "password": "Kaluramji@123"
}'
```

**Login User**
```bash
curl --location 'http://localhost:8000/api/v1/user/login' \
--header 'Content-Type: application/json' \
--data-raw '{
    "email": "kaluramkanesh@126gmail.com",
    "password": "Kaluramji@123"
}'
```

---

### Document Management *(Requires Bearer Token)*

**Upload PDF**
```bash
curl --location 'http://localhost:8000/api/v1/pdf/upload/{userId}' \
--header 'Authorization: Bearer <YOUR_JWT_TOKEN>' \
--form 'file=@"/path/to/your.pdf"'
```

**Get All PDFs for a User**
```bash
curl --location 'http://localhost:8000/api/v1/pdf/get/{userId}' \
--header 'Authorization: Bearer <YOUR_JWT_TOKEN>'
```

**Soft Delete PDF**
```bash
curl --location --request PATCH 'http://localhost:8000/api/v1/pdf/delete/{userId}/{documentId}' \
--header 'Authorization: Bearer <YOUR_JWT_TOKEN>'
```

---

## Notes
- **Upload Limit**: Controlled by `MAX_UPLOADS_PER_USER` in `.env`.
- **PDF Parsing**: Uses [pdf-parse](https://www.npmjs.com/package/pdf-parse) for extracting text from multi-page PDFs.
- **Soft Deletes**: Deleted documents are not physically removed, just hidden from list endpoints.
