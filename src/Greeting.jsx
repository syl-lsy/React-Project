import React from 'react';
import PropTypes from 'prop-types';

function Greeting(props) {
  function handleChangeClick() {
    props.childEvents(3);
  }
  return (
    <>
      <div>{props.name}</div>
      <button onClick={handleChangeClick}>click</button>
    </>
  );
}
Greeting.defaultProps = {
  name: 'World',
};
Greeting.propTypes = {
  name: PropTypes.number.isRequired,
};
export default Greeting;
