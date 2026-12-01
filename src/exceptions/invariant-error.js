import ClientError from '../exceptions/client-error.js';
 
class InvariantError extends ClientError {
  constructor(message) {
    super(message);
    this.name = 'InvariantError';
  }
}
 
export default InvariantError;

// mewarisi (extends) kelas ClientError yang sebelumnya dibuat
// dan digunakan untuk kesalahan bisnis logic pada data yang dikirim client