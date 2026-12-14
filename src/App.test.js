import React from 'react';
import { render, screen, within, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import emailjs from '@emailjs/browser';
import App from './App';

jest.mock('@emailjs/browser', () => ({ sendForm: jest.fn() }));

test('presents three static work samples and visible profile links', () => {
  render(<App />);
  const work = screen.getByRole('region', { name: 'Selected Work' });
  expect(within(work).getAllByRole('article')).toHaveLength(3);
  expect(within(work).getByRole('link', { name: /CesiumJS/ })).toHaveAttribute('href', 'https://github.com/CesiumGS/cesium/pull/12146');
  expect(within(work).getByRole('link', { name: /StudyFlow/ })).toHaveAttribute('href', 'https://github.com/Alforoan/studyflow/pull/269');
  expect(within(work).getByText(/about 90%/)).toBeInTheDocument();
  expect(within(work).getAllByRole('link')).toHaveLength(2);
  const intro = screen.getByRole('region', { name: 'Introduction' });
  expect(within(intro).getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/okrayum');
  expect(within(intro).getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/jason-morgan-dev/');
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  const nav = screen.getByRole('navigation', { name: 'Main navigation' });
  for (const link of within(nav).getAllByRole('link')) {
    expect(document.querySelector(link.getAttribute('href'))).toBeInTheDocument();
  }
  expect(document.querySelector('.swiper')).toBeNull();
});

function fillContact() {
  for (const [label, value] of [['Name:', 'Preview Test'], ['Email:', 'preview@example.com'], ['Subject:', 'Local test'], ['Message:', 'Mocked delivery only.']]) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }
}

test('preserves contact form delivery and success feedback', async () => {
  emailjs.sendForm.mockResolvedValueOnce({ text: 'OK' });
  render(<App />);
  fillContact();
  fireEvent.click(screen.getByRole('button', { name: /SEND MESSAGE/ }));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Message sent!'));
  expect(emailjs.sendForm).toHaveBeenCalledWith(expect.any(String), expect.any(String), expect.any(HTMLFormElement), expect.any(String));
  expect(screen.getByLabelText('Name:')).toHaveValue('');
});

test('preserves contact form error feedback', async () => {
  const errorLog = jest.spyOn(console, 'error').mockImplementation(() => {});
  emailjs.sendForm.mockRejectedValueOnce({ text: 'Mock delivery failure' });
  render(<App />);
  fillContact();
  fireEvent.click(screen.getByRole('button', { name: /SEND MESSAGE/ }));
  await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong'));
  expect(screen.getByRole('button', { name: /SEND MESSAGE/ })).toBeEnabled();
  errorLog.mockRestore();
});
