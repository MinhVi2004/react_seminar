import './TodoList.scss';
import { TodoWrapper } from './components/TodoWrapper';
import { ToggleSwitch } from './components/ToggleSwitch';

function TodoList() {
  return (
    <div className='todo-list-wrapper'>
        <ToggleSwitch />
      <div className="App">
      <TodoWrapper />
      </div>
    </div>
    
  );
}

export default TodoList;
