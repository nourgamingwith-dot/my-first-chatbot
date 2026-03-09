const express = require('express');
const brain = require('brain.js');
const path = require('path');
const app = express();
app.use(express.json());
app.use(express.static(__dirname,));
const network = new brain.recurrent.LSTM();
const data = [
    {input: 'hi',output:'greeting'},
    {input: 'hello',output:'greeting'},
    {input: 'hey',output:'greeting'},
    {input: 'goodbye',output:'goodbye'},
    {input: 'bye',output:'goodbye'},
    {input: 'how are you',output:'status'},
    {input: 'how are you doing',output:'status'},
    {input: 'what is your name',output:'askname'},
    {input: 'your name is what',output:'askname'}
];
network.train(data, {iterations:2000,gpu:false, log: true});
const botreply = {
    greeting:["hi there how can i help you today","hello there how is it going","hey how are you doing,how can i assist you today"],
    goodbye:["goodbye, see you soon","bye, i will be waiting for your texts"],
    status:["i am fine how about you","i am doing greet and you"],
    askname:["my name is chatMSE","i am chatMSE"]
};
app.post('/chat', (req, res) => {
    const usermessage = req.body.message.toLowerCase();
    const category = network.run(usermessage);
    const reply = botreply[category]||"i am sorry i can not understand";
    res.json({reply: reply});

});
app.listen(3000, () => console.log("server is runing on https://localhost:3000"));
