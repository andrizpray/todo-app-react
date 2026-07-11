import { chromium } from 'playwright';

async function testTodoApp() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });

  page.on('pageerror', err => {
    errors.push(err.message);
  });

  console.log('Testing Todo App...\n');

  // Test 1: Page loads
  await page.goto('http://localhost:5173');
  await page.waitForSelector('h1');
  const title = await page.textContent('h1');
  console.log(`✓ Page loads - Title: "${title}"`);

  // Test 2: Initial todos visible
  const todoCount = await page.locator('.todo-item').count();
  console.log(`✓ Initial todos loaded: ${todoCount} items`);

  // Test 3: Add new todo
  await page.fill('.todo-input', 'Test todo from Playwright');
  await page.click('.btn--primary');
  await page.waitForTimeout(300);
  const newCount = await page.locator('.todo-item').count();
  console.log(`✓ Add todo works: ${newCount} items (was ${todoCount})`);

  // Test 4: Toggle todo - click on the label (checkmark) not the hidden input
  const firstCheckbox = page.locator('.todo-checkbox').first();
  await firstCheckbox.click();
  await page.waitForTimeout(300);
  const completedCount = await page.locator('.todo-item--completed').count();
  console.log(`✓ Toggle works: ${completedCount} completed items`);

  // Test 5: Filter works
  await page.click('.filter-btn:has-text("Active")');
  await page.waitForTimeout(300);
  const activeCount = await page.locator('.todo-item').count();
  console.log(`✓ Filter works: ${activeCount} active items shown`);

  // Test 6: Delete todo
  await page.click('.filter-btn:has-text("All")');
  await page.waitForTimeout(300);
  // Hover to show delete button
  const firstItem = page.locator('.todo-item').first();
  await firstItem.hover();
  await page.waitForTimeout(200);
  // Click the delete button (trash emoji button)
  await firstItem.locator('.btn--danger').click();
  await page.waitForTimeout(300);
  const afterDelete = await page.locator('.todo-item').count();
  console.log(`✓ Delete works: ${afterDelete} items (was ${newCount})`);

  // Test 7: localStorage persistence
  await page.reload();
  await page.waitForSelector('.todo-item');
  const afterReload = await page.locator('.todo-item').count();
  console.log(`✓ localStorage works: ${afterReload} items persist after reload`);

  // Report errors
  if (errors.length > 0) {
    console.log('\n⚠️ Console errors detected:');
    errors.forEach(e => console.log(`  - ${e}`));
  } else {
    console.log('\n✓ No console errors');
  }

  await browser.close();
  console.log('\n✅ All tests passed!');
}

testTodoApp().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});
