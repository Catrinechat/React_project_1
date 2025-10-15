import logo from '../logo.svg';
import '../App.css';
import ChildrenComponent from './ChildrenComponent';
const FirstComponent = () => {
    return (
        <div>
            <h>Первый компонент</h>
            <p>Всем привет! это мой компонент!</p>
             <img src={logo} className="App-logo" alt="logo" />
             <ChildrenComponent name="Мария" text="Привет мир!">
             </ChildrenComponent>
             
        </div>
    )
}

export default FirstComponent;