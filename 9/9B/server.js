var express = require('express');
var app = express();
var fs = require('fs');

app.use(express.json());

// List all users
app.get('/listUsers', function (req, res) {
  fs.readFile(__dirname + "/" + "users.json", 'utf8', function (err, data) {
    res.end(data);
  });
});

// Add a new user
app.post('/addUser', function (req, res) {
  fs.readFile(__dirname + "/" + "users.json", 'utf8', function (err, data) {
    data = JSON.parse(data);
    const newUser = req.body;
    data["user" + newUser.id] = newUser;

    fs.writeFile(__dirname + "/" + "users.json",
      JSON.stringify(data, null, 2),
      function () {
        res.end(JSON.stringify(data));
      }
    );
  });
});

// Delete a user
app.delete('/deleteUser', function (req, res) {
  fs.readFile(__dirname + "/" + "users.json", 'utf8', function (err, data) {
    data = JSON.parse(data);
    const userId = req.body.id;
    delete data["user" + userId];

    fs.writeFile(__dirname + "/" + "users.json",
      JSON.stringify(data, null, 2),
      function () {
        res.end(JSON.stringify(data));
      }
    );
  });
});

// Get user by ID
app.get('/:id', function (req, res) {
  fs.readFile(__dirname + "/" + "users.json", 'utf8', function (err, data) {
    var users = JSON.parse(data);
    var user = users["user" + req.params.id];
    res.end(JSON.stringify(user));
  });
});

// Start server
var server = app.listen(8080, function () {
  console.log("Server running at http://localhost:8080");
});