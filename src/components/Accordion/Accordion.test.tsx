import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Accordion } from './Accordion';
import { AccordionItem } from './AccordionItem';
import { AccordionPanel } from './AccordionPanel';
import { AccordionTrigger } from './AccordionTrigger';

it('updates uncontrolled state and reports the new value', async () => {
  const user = userEvent.setup();
  const onValueChange = vi.fn();

  render(
    <Accordion defaultValue={['section-a']} onValueChange={onValueChange}>
      <AccordionItem value="section-a">
        <AccordionTrigger>Section A</AccordionTrigger>
        <AccordionPanel>Content A</AccordionPanel>
      </AccordionItem>
    </Accordion>,
  );

  const trigger = screen.getByRole('button', { name: 'Section A' });
  const panel = screen.getByRole('region', { name: 'Section A' });

  expect(trigger).toHaveAttribute('aria-expanded', 'true');
  expect(trigger).toHaveAttribute('aria-controls', panel.id);
  expect(panel).toHaveAttribute('aria-labelledby', trigger.id);

  await user.click(trigger);

  expect(onValueChange).toHaveBeenLastCalledWith([]);
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
  expect(panel).toHaveAttribute('hidden');
});

it('reports controlled changes without changing until the value prop updates', async () => {
  const user = userEvent.setup();
  const onValueChange = vi.fn();
  const props = { value: [], onValueChange };
  const view = render(
    <Accordion {...props}>
      <AccordionItem value="section-a">
        <AccordionTrigger>Section A</AccordionTrigger>
        <AccordionPanel>Content A</AccordionPanel>
      </AccordionItem>
    </Accordion>,
  );

  const trigger = screen.getByRole('button', { name: 'Section A' });

  await user.click(trigger);

  expect(onValueChange).toHaveBeenCalledWith(['section-a']);
  expect(trigger).toHaveAttribute('aria-expanded', 'false');

  view.rerender(
    <Accordion value={['section-a']} onValueChange={onValueChange}>
      <AccordionItem value="section-a">
        <AccordionTrigger>Section A</AccordionTrigger>
        <AccordionPanel>Content A</AccordionPanel>
      </AccordionItem>
    </Accordion>,
  );

  expect(trigger).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('region', { name: 'Section A' })).toBeInTheDocument();
});

it('moves focus in DOM order, skips disabled triggers, and wraps when loop is enabled', async () => {
  const user = userEvent.setup();

  render(
    <Accordion loop>
      <AccordionItem value="section-a">
        <div>
          <AccordionTrigger>Section A</AccordionTrigger>
        </div>
        <AccordionPanel>Content A</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="section-b" disabled>
        <AccordionTrigger>Section B</AccordionTrigger>
        <AccordionPanel>Content B</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="section-c">
        <AccordionTrigger>Section C</AccordionTrigger>
        <AccordionPanel>Content C</AccordionPanel>
      </AccordionItem>
    </Accordion>,
  );

  const triggerA = screen.getByRole('button', { name: 'Section A' });
  const triggerC = screen.getByRole('button', { name: 'Section C' });

  triggerA.focus();
  await user.keyboard('{ArrowDown}');
  expect(triggerC).toHaveFocus();

  await user.keyboard('{ArrowDown}');
  expect(triggerA).toHaveFocus();

  await user.keyboard('{End}');
  expect(triggerC).toHaveFocus();

  await user.keyboard('{Home}');
  expect(triggerA).toHaveFocus();
});

it('keeps nested Accordion triggers out of the parent navigation order', async () => {
  const user = userEvent.setup();

  render(
    <Accordion>
      <AccordionItem value="outer-a">
        <AccordionTrigger>Outer A</AccordionTrigger>
        <AccordionPanel>Content A</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="outer-b">
        <AccordionTrigger>Outer B</AccordionTrigger>
        <AccordionPanel>
          <Accordion value={[]} onValueChange={() => {}}>
            <AccordionItem value="inner">
              <AccordionTrigger>Inner</AccordionTrigger>
              <AccordionPanel>Inner content</AccordionPanel>
            </AccordionItem>
          </Accordion>
        </AccordionPanel>
      </AccordionItem>
    </Accordion>,
  );

  const outerA = screen.getByRole('button', { name: 'Outer A' });
  const outerB = screen.getByRole('button', { name: 'Outer B' });

  outerA.focus();
  await user.keyboard('{ArrowDown}');

  expect(outerB).toHaveFocus();
});
