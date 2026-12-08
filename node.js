module.exports = function(RED) {
  function MynameNode(config) {
    RED.nodes.createNode(this, config);
    var node = this;
    node.on('input', function(msg) {
      msg.payload = "MyName";
      node.send(msg);
    });
  }
  RED.nodes.registerType("myname", MynameNode);
}