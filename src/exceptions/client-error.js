class ClientError extends Error {
    constructor(message, statusCode = 400) {
        super(message);
        this.name = 'ClientError';
        this.statusCode = statusCode;
    }
}

export default ClientError;

// client error mewarisi (extends) kelas Error bawaan JS 
// & digunakan untuk menangani error yang berasal dari client / pengguna