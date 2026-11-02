const {EventEmitter} = require('events');

class button extends EventEmitter{}

const button = new button();
button.on('click',()=> console.log('button click'))
button.on('mouseover',() => console.log())

button.event('click');
button.event('mouseover');