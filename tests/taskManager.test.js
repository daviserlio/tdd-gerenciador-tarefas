import { removeTask } from '../src/taskManager.js'; // Adicione no topo

describe('removeTask', () => {
  it('deve remover uma tarefa pelo ID', () => {
    const tasks = [{ id: 1, title: 'Tarefa 1' }];
    const updated = removeTask(tasks, 1);
    expect(updated).toHaveLength(0);
  });
});