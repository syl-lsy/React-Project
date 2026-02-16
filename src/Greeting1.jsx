import React, { Component } from 'react';
import PropTypes from 'prop-types';
class Greeting1 extends Component {
  constructor(props) {
    super(props);
    this.state = { name: 1 };
  }
  render() {
    return (
      <>
        <div>{this.props.name}</div>
        <div>{this.props.content}</div>
      </>
    );
  }
}
Greeting1.propTypes = {
  content: PropTypes.number.isRequired,
};
Greeting1.defaultProps = {
  name: 2,
};
export default Greeting1;
