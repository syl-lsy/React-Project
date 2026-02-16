import React from 'react';
import { useState } from 'react';
import Greeting1 from './Greeting1';
import Greeting from './Greeting';
import './App.css';
const arr = [
  { id: 1, name: 'John', age: 30 },
  { id: 2, name: 'Jane', age: 25 },
  { id: 3, name: 'Bob', age: 35 },
];
const styles = {
  color: 'skyblue',
  fontSize: '20px',
};
const arr2 = arr.map(item => {
  return (
    <div
      key={item.id}
      style={styles}
    >
      姓名: {item.name} 年龄: {item.age}
    </div>
  );
});

const user = {
  name: 'John',
  imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
  imageSize: 90,
};
const products = [
  {
    id: 1,
    name: 'Apple iPhone 12',
    price: 999.99,
    description: 'The latest iPhone with 5G capabilities.',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S21',
    price: 899.99,
  },
  {
    id: 3,
    name: 'Google Pixel 5',
    price: 799.99,
    description: 'The latest Pixel with 5G capabilities.',
  },
];
const listItems = products.map(product => {
  return (
    <li key={product.id}>
      商品名称: {product.name} 价格: {product.price} 描述: {product.description ? product.description : '暂无描述'}
    </li>
  );
});
const imageStyle = { width: user.imageSize + 'px', height: user.imageSize + 'px' };
const l1 = React.createElement('li', null, 'JSX执行很快1');
const l2 = React.createElement('li', null, '在编译的时候就能发现错误');
const l3 = React.createElement('li', null, '使用JSX编译模板更加简单快速');
const ul = React.createElement('ul', null, l1, l2, l3);
const h1 = React.createElement('h1', null, '欢迎学习React');
const p = React.createElement('p', null, 'JSX是React的核心特性之一');
const div = React.createElement('div', { className: 'App' }, h1, p, ul);
const pointBtn = (val, e) => {
  e.preventDefault();
  console.log(e); // 指向的是合成事件
  console.log(e.nativeEvent); // 指向的是原生事件
  console.log(val);
};

class Child extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 1,
    };
  }

  handleClick() {
    console.log('子组件被点击了');
    // this.setState(
    //   {
    //     count: this.state.count + 1,
    //   },
    //   () => {
    //     console.log(this.state.count);
    //   },
    // );
    this.setState((prevState, props) => {
      return {
        count: prevState.count + 1 + props.count,
      };
    });
    this.setState((prevState, props) => {
      return {
        count: prevState.count + 1,
      };
    });
    this.setState((prevState, props) => {
      return {
        count: prevState.count + 1,
      };
    });
  }

  render() {
    return (
      <>
        <div>{this.state.count}</div>
        <div onClick={() => this.handleClick()}>子组件</div>
      </>
    );
  }
}

export default function App() {
  const [count, setCount] = useState(1);
  function changeHandler(val) {
    console.log('这个是传入子组件的函数');
    alert(val);
  }
  return (
    <>
      <div className='app_content'>
        {arr2} ------ {div}
      </div>
      <img
        className='avatar'
        alt={'Photo + ' + user.name}
        src={user.imageUrl}
        style={imageStyle}
      />
      <div id='products'>{listItems}</div>
      <button onClick={e => pointBtn('123', e)}>按钮</button>
      <Child count={count} />
      <Greeting1 content='zs' />
      <Greeting
        name='zs'
        childEvents={changeHandler}
      />
    </>
  );
}
