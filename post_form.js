var express = require('express');
var app = express();

var bodyParser = require('body-parser');

var urlencodedParser = bodyParser.urlencoded({ extended: false });

app.use(express.static('public'));
app.use(express.static('view'));

app.get('/', function (req, res) {
  res.sendFile(__dirname + '/' + '/view/index.html');
});

app.post('/Process_post', urlencodedParser, function (req, res) {
  response = {
    first_name: req.query.first_name,
    last_name: req.query.last_name,
    gender: req.query.gender,
  };

  console.log(response);
  res.end(JSON.stringify(response));
  res.end(JSON.parse(response));
});

app.listen(3000, () => {
  console.log('Server is running on htttp://localhost:3000');
});
