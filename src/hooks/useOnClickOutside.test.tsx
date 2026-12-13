import { fireEvent, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { useOnClickOutside } from './useOnClickOutside';

interface HookHarnessProps {
  onOutsideClick: (event: PointerEvent) => void;
}

function HookHarness({ onOutsideClick }: HookHarnessProps) {
  const ref = useRef<HTMLDivElement>(null);
  useOnClickOutside(ref, onOutsideClick);

  return (
    <>
      <div ref={ref}>
        <button type="button">inside</button>
      </div>
      <button type="button">outside</button>
    </>
  );
}

it('calls the callback with the pointer event when the target is outside the ref', () => {
  const onOutsideClick = vi.fn();

  render(<HookHarness onOutsideClick={onOutsideClick} />);
  fireEvent.pointerDown(screen.getByRole('button', { name: 'outside' }));

  expect(onOutsideClick).toHaveBeenCalledOnce();
  expect(onOutsideClick).toHaveBeenCalledWith(expect.objectContaining({ type: 'pointerdown' }));
});

it('does not call the callback when the target is inside the ref', () => {
  const onOutsideClick = vi.fn();

  render(<HookHarness onOutsideClick={onOutsideClick} />);
  fireEvent.pointerDown(screen.getByRole('button', { name: 'inside' }));

  expect(onOutsideClick).not.toHaveBeenCalled();
});

it('removes the document listener on unmount', () => {
  const onOutsideClick = vi.fn();
  const { unmount } = render(<HookHarness onOutsideClick={onOutsideClick} />);

  unmount();
  fireEvent.pointerDown(document.body);

  expect(onOutsideClick).not.toHaveBeenCalled();
});
