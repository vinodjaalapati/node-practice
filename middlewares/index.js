const fs = require("fs");

function logRequest(file) {
  return (req, res, next) => {
    const logEntry = `${new Date()} ${req.method} ${req.url} ${req.ip}\n`;
    fs.appendFile(file, logEntry, (err) => {
      if (err) {
        console.error("Failed to write to log file:", err);
      }
    });
    next();
  };
}

module.exports = logRequest;
