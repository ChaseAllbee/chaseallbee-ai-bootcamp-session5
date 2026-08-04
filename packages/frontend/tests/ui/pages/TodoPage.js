class TodoPage {
  constructor(page) {
    this.page = page;
    this.input = page.getByPlaceholder('What needs to be done?');
    this.addButton = page.getByRole('button', { name: /add/i });
    this.emptyStateMessage = page.getByText(/no todos yet/i);
    this.errorMessage = page.getByText(/error loading todos/i);
  }

  async goto() {
    await this.page.goto('http://localhost:3000');
  }

  async addTodo(title) {
    await this.input.fill(title);
    const responsePromise = this.page.waitForResponse(response => 
      response.url().includes('/api/todos') && response.status() === 201
    );
    await this.addButton.click();
    await responsePromise;
  }

  todoItem(title) {
    return this.page.getByText(title);
  }

  todoCheckbox(title) {
    const listItem = this.page.locator('li', { has: this.page.getByText(title) });
    return listItem.getByRole('checkbox');
  }

  todoDeleteButton(title) {
    const listItem = this.page.locator('li', { has: this.page.getByText(title) });
    return listItem.getByTestId('delete-button');
  }

  async toggleTodo(title) {
    const responsePromise = this.page.waitForResponse(response => 
      response.url().includes('/toggle') && response.status() === 200
    );
    await this.todoCheckbox(title).click();
    await responsePromise;
  }

  async deleteTodo(title) {
    const responsePromise = this.page.waitForResponse(response => 
      response.url().includes('/api/todos') && response.request().method() === 'DELETE'
    );
    await this.todoDeleteButton(title).click();
    await responsePromise;
  }

  async getStatsText() {
    const stats = await this.page.locator('.MuiChip-root').allTextContents();
    return stats;
  }

  async isTodoCompleted(title) {
    const todoText = this.page.getByText(title);
    const textDecoration = await todoText.evaluate(el => 
      window.getComputedStyle(el).textDecoration
    );
    return textDecoration.includes('line-through');
  }
}

module.exports = { TodoPage };
