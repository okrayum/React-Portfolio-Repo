import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import emailjs from '@emailjs/browser';
import ContactForm from './ContactForm';

jest.mock('@emailjs/browser', () => ({ sendForm: jest.fn() }));
jest.mock('react-google-recaptcha', () => {
  const React = require('react');
  return React.forwardRef((props, ref) => {
    const [token, setToken] = React.useState('');
    React.useImperativeHandle(ref, () => ({ reset: () => setToken('') }));
    return <div>
      <textarea name="g-recaptcha-response" value={token} readOnly hidden />
      <button type="button" onClick={() => { setToken('unit-test-token'); props.onChange('unit-test-token'); }}>Verify test CAPTCHA</button>
      <button type="button" onClick={() => { setToken(''); props.onExpired(); }}>Expire test CAPTCHA</button>
      <button type="button" onClick={props.onErrored}>Simulate verification error</button>
    </div>;
  });
});

function fillForm() {
  for (const [label, value] of [['Name:', 'QA'], ['Email:', 'qa@example.com'], ['Subject:', 'Local unit test'], ['Message:', 'Mocked only']]) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }
}

beforeEach(() => jest.clearAllMocks());

test('blocks delivery until verified, includes the token, and resets after success', async () => {
  emailjs.sendForm.mockImplementationOnce(async (_service, _template, form) => {
    expect(new FormData(form).get('g-recaptcha-response')).toBe('unit-test-token');
    return {text: 'OK'};
  });
  const {container} = render(<ContactForm captchaSiteKey="unit-test-site-key" />);
  fillForm();
  expect(screen.getByRole('button', {name:'SEND MESSAGE'})).toBeDisabled();
  fireEvent.submit(container.querySelector('form'));
  expect(emailjs.sendForm).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', {name:'Verify test CAPTCHA'}));
  fireEvent.click(screen.getByRole('button', {name:'SEND MESSAGE'}));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Message sent!'));
  expect(emailjs.sendForm).toHaveBeenCalledTimes(1);
  expect(screen.getByRole('button', {name:'SEND MESSAGE'})).toBeDisabled();
  expect(container.querySelector('[name="g-recaptcha-response"]')).toHaveValue('');
});

test('an expired verification blocks delivery again', () => {
  const {container} = render(<ContactForm captchaSiteKey="unit-test-site-key" />);
  fillForm();
  fireEvent.click(screen.getByRole('button', {name:'Verify test CAPTCHA'}));
  expect(screen.getByRole('button', {name:'SEND MESSAGE'})).toBeEnabled();
  fireEvent.click(screen.getByRole('button', {name:'Expire test CAPTCHA'}));
  fireEvent.submit(container.querySelector('form'));
  expect(emailjs.sendForm).not.toHaveBeenCalled();
  expect(screen.getByRole('button', {name:'SEND MESSAGE'})).toBeDisabled();
});

test('a verification error offers direct email and blocks delivery', () => {
  render(<ContactForm captchaSiteKey="unit-test-site-key" />);
  fireEvent.click(screen.getByRole('button', {name:'Simulate verification error'}));
  expect(screen.getByRole('alert')).toHaveTextContent('Verification could not load');
  expect(screen.getByRole('link', {name:'email me directly'})).toHaveAttribute('href', 'mailto:jasonmorgan.dev@gmail.com');
  expect(screen.getByRole('button', {name:'SEND MESSAGE'})).toBeDisabled();
});

test('failed delivery requires a fresh token before retrying', async () => {
  const log = jest.spyOn(console, 'error').mockImplementation(() => {});
  emailjs.sendForm.mockRejectedValueOnce({text:'Mock failure'});
  render(<ContactForm captchaSiteKey="unit-test-site-key" />);
  fillForm();
  fireEvent.click(screen.getByRole('button', {name:'Verify test CAPTCHA'}));
  fireEvent.click(screen.getByRole('button', {name:'SEND MESSAGE'}));
  await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong'));
  expect(screen.getByRole('button', {name:'SEND MESSAGE'})).toBeDisabled();
  fireEvent.click(screen.getByRole('button', {name:'Verify test CAPTCHA'}));
  expect(screen.getByRole('button', {name:'SEND MESSAGE'})).toBeEnabled();
  log.mockRestore();
});
