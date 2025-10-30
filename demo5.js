class Football extends React.Component {
  shoot = () => {
    alert(this);
    /*
      The 'this' keyword refers to the component object.
      Since we never set what 'this' should be, it will
      print out "[object Object]" in the alert.
    */
  }

  render() {
    return (
      <button onClick={this.shoot}>Take the shot!</button>
    );
  }
}

ReactDOM.render(<Football />, document.getElementById('root'));
