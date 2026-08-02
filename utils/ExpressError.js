class ExpressError extends Error{
  constructor(statuseCode, message){
    super();
    this.statuseCode = statuseCode;
    this.message = message;
  }
}
module.exports = ExpressError;