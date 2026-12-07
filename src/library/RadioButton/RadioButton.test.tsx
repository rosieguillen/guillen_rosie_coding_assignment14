import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { RadioButton } from './RadioButton';

test('the radio button is visible', async () => {
  render(<RadioButton label="Standard delivery" />);

  expect(
    screen.getByRole('radio', { name: 'Standard delivery' }),
  ).toBeVisible();
});

test('the background changes when disabled', async () => {
  const { rerender } = render(
    <RadioButton label="Standard delivery" backgroundColor="#ffffff" />,
  );

  const radio = screen.getByRole('radio');
  // The visual disabled state belongs to the wrapping label, not the native input.
  // eslint-disable-next-line testing-library/no-node-access
  const wrapper = radio.closest('label');

  expect(wrapper).toHaveStyle('background-color: #ffffff');

  rerender(
    <RadioButton
      label="Standard delivery"
      backgroundColor="#ffffff"
      disabled
    />,
  );

  expect(radio).toBeDisabled();
  expect(wrapper).toHaveStyle('background-color: #d1d5db');
});

test('selecting another radio changes the group selection', async () => {
  render(
    <>
      <RadioButton label="Standard" name="delivery" value="standard" />
      <RadioButton label="Express" name="delivery" value="express" />
    </>,
  );

  const standard = screen.getByRole('radio', { name: 'Standard' });
  const express = screen.getByRole('radio', { name: 'Express' });

  await userEvent.click(standard);
  expect(standard).toBeChecked();

  await userEvent.click(express);
  expect(express).toBeChecked();
  expect(standard).not.toBeChecked();
});

test('a disabled radio cannot be selected', async () => {
  render(<RadioButton label="Unavailable" disabled />);

  const radio = screen.getByRole('radio', { name: 'Unavailable' });

  await userEvent.click(radio);

  expect(radio).not.toBeChecked();
});
