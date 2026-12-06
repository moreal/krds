import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { cleanup, render } from '../render';
import { FixtureApp } from '../../src/fixture-app';

const Probe = () => <FixtureApp componentId="__probe" caseId="native-state" />;
const button = () => page.getByRole('button', { name: 'Probe increment' });
const value = () => page.getByRole('status', { name: 'Probe value' });

test('native adapter renders, clicks, applies controlled bridge updates and cleans up', async () => {
  render(Probe);
  await expect.element(value()).toHaveTextContent('0');
  await userEvent.click(button());
  await expect.element(value()).toHaveTextContent('1');
  expect(window.__KRDS_FIXTURE__?.readEvents()).toEqual([{ name: 'change', detail: { value: 1 } }]);
  await window.__KRDS_FIXTURE__!.setState({ count: 7, label: 'Updated probe' });
  await expect.element(value()).toHaveTextContent('7');
  await userEvent.click(page.getByRole('button', { name: 'Updated probe' }));
  await expect.element(value()).toHaveTextContent('8');
  await window.__KRDS_FIXTURE__!.setState({ disabled: true });
  await expect.element(page.getByRole('button', { name: 'Updated probe' })).toBeDisabled();
  await userEvent.click(page.getByRole('button', { name: 'Updated probe' }), { force: true });
  await expect.element(value()).toHaveTextContent('8');
  expect(window.__KRDS_FIXTURE__?.readEvents()).toEqual([{ name: 'change', detail: { value: 1 } }, { name: 'change', detail: { value: 8 } }]);
  const bridge = window.__KRDS_FIXTURE__!;
  expect(bridge.getState().count).toBe(8);
  cleanup();
  expect(document.querySelector('[aria-label="Probe value"]')).toBeNull();
  expect(window.__KRDS_FIXTURE__).toBeUndefined();
  await expect(bridge.setState({ count: 10 })).rejects.toThrow('Fixture bridge disposed');
});

test('native adapter reports focus separately after its synthetic click', async () => {
  render(Probe);
  await userEvent.click(button());
  await expect.element(button()).toHaveFocus();
});
