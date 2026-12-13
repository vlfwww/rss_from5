import { useId, useState } from 'react';
import { Modal } from './components/Modal';
import { Accordion } from './components/Accordion/Accordion';
import { AccordionItem } from './components/Accordion/AccordionItem';
import { AccordionPanel } from './components/Accordion/AccordionPanel';
import { AccordionTrigger } from './components/Accordion/AccordionTrigger';
import { Combobox } from './components/Combobox';
import type { ComboboxValue } from './components/Combobox/Combobox.types';
import { FilteredList } from './components/FilteredList/FilteredList';
import { scenarioCatalog } from './components/FilteredList/catalog';
import './App.css';

const patternExplanations = [
  {
    value: 'composition',
    title: 'Compound Composition & Shared Context',
    description:
      'Splitting widgets like Accordion and Combobox into coordinated subcomponents preserves flexible external markup while keeping state, IDs, and relationships encapsulated inside context.',
  },
  {
    value: 'accessibility',
    title: 'ARIA Semantics & Keyboard-First Navigation',
    description:
      'Explicit ARIA relationships such as aria-expanded, aria-controls, and aria-activedescendant, combined with predictable keyboard shortcuts, keep widgets operable without a pointer.',
  },
  {
    value: 'state-ownership',
    title: 'Single Source of Truth in State Ownership',
    description:
      'In uncontrolled mode a component owns its state; in controlled mode the parent supplies the value and handles change requests, making ownership clear to both sides.',
  },
];

const colorOptions = [
  { value: 'ocean-blue', label: 'Ocean Blue', swatch: '#2563eb' },
  { value: 'coral', label: 'Coral', swatch: '#f97360' },
  { value: 'forest-green', label: 'Forest Green', swatch: '#15803d' },
  { value: 'golden-amber', label: 'Golden Amber', swatch: '#d97706' },
];

interface ComboboxShowcaseProps {
  selectedValue: ComboboxValue | null;
  onValueChange: (value: ComboboxValue | null) => void;
}

function SessionInformation() {
  return (
    <>
      <p>
        Перед началом сессии проверьте выбранные параметры и убедитесь, что они соответствуют
        текущей задаче. Эти настройки можно просмотреть до подтверждения.
      </p>
      <p>
        Стандартный режим подходит для обычной работы и сохраняет привычный порядок взаимодействия.
        Для более сложных задач можно выбрать расширенный режим проверки.
      </p>
      <p>
        Изменения параметров действуют только в рамках этой демонстрации. Закрытие окна возвращает
        вас к кнопке, которая открыла диалог.
      </p>
      <p>
        Если содержимое не помещается по высоте, диалог ограничивает размер и прокручивает
        внутреннюю область, не выводя действия за пределы окна просмотра.
      </p>
      <p>
        Клавиатурная навигация остаётся внутри диалога. Используйте Tab и Shift+Tab для перехода
        между доступными элементами, а Escape — чтобы закрыть окно.
      </p>
      <p>
        Перед подтверждением проверьте, что выбранная команда соответствует ожидаемому результату.
        Если условия изменились, вернитесь к настройкам и выберите подходящий режим.
      </p>
      <p>
        Для длинных сессий сохраняйте промежуточные результаты и регулярно проверяйте состояние
        работы. Это поможет продолжить процесс после перерыва без повторения уже выполненных шагов.
      </p>
      <p>
        Если появится предупреждение, прочитайте его полностью и проверьте связанные параметры. Не
        закрывайте сообщение до тех пор, пока не станет понятно, требуется ли действие.
      </p>
      <p>
        После завершения можно вернуться к этой странице и открыть диалог повторно. Демонстрация
        показывает, как портал сохраняет компонент в React-дереве, хотя окно находится отдельно.
      </p>
      <p>
        Окно ограничивает высоту относительно текущего viewport. При изменении размера окна
        доступное пространство пересчитывается, а содержимое остаётся доступным для прокрутки.
      </p>
      <p>
        Элементы управления намеренно размещены после длинного текста. Используйте клавиатуру, чтобы
        убедиться, что Tab-цикл не уходит на элементы страницы за диалогом.
      </p>
    </>
  );
}

function SessionOptions() {
  return (
    <fieldset>
      <legend>Параметры</legend>
      <label>
        Режим проверки
        <select defaultValue="standard">
          <option value="standard">Стандартный</option>
          <option value="extended">Расширенный</option>
        </select>
      </label>
      <label className="modal__checkbox">
        <input type="checkbox" defaultChecked />
        Проверить параметры перед началом
      </label>
    </fieldset>
  );
}

function ModalShowcase() {
  return (
    <section className="showcase__section" aria-labelledby="modal-showcase-heading">
      <h2 id="modal-showcase-heading">Modal dialog</h2>
      <p>Open the session parameters and explore the dialog with the keyboard.</p>
      <Modal.Root>
        <Modal.Trigger className="modal__trigger">Открыть длинный диалог</Modal.Trigger>
        <Modal.Content className="modal__content">
          <Modal.Title className="modal__title">Условия и параметры сессии</Modal.Title>
          <SessionInformation />
          <SessionOptions />
          <Modal.Close className="modal__close">Закрыть</Modal.Close>
        </Modal.Content>
      </Modal.Root>
    </section>
  );
}

function AccordionShowcase() {
  return (
    <section className="showcase__section" aria-labelledby="patterns-heading">
      <h2 id="patterns-heading">Patterns behind the components</h2>
      <p>
        Explore the composition and accessibility ideas shared by the widgets in this kit. Open
        multiple topics to compare them.
      </p>
      <Accordion className="accordion" defaultValue={['composition']}>
        {patternExplanations.map(({ value, title, description }) => (
          <AccordionItem className="accordion__item" key={value} value={value}>
            <AccordionTrigger className="accordion__trigger">{title}</AccordionTrigger>
            <AccordionPanel className="accordion__panel">
              <p>{description}</p>
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function ComboboxShowcase({ selectedValue, onValueChange }: ComboboxShowcaseProps) {
  const selectedColor = colorOptions.find((option) => option.value === selectedValue);
  const inputId = useId();
  const labelId = useId();
  const descriptionId = useId();

  return (
    <section className="showcase__section" aria-labelledby="combobox-heading">
      <h2 id="combobox-heading">Keyboard-first color selection</h2>
      <p id={descriptionId}>Search the palette and use the arrow keys to select a color.</p>
      <div className="combobox">
        <Combobox.Root value={selectedValue} onValueChange={onValueChange}>
          <label id={labelId} htmlFor={inputId}>
            Search colors
          </label>
          <Combobox.Input
            id={inputId}
            className="combobox__input"
            aria-labelledby={labelId}
            aria-describedby={descriptionId}
            placeholder="Type a color name"
          />
          <Combobox.List className="combobox__list" aria-label="Color options">
            {colorOptions.map(({ value, label }) => (
              <Combobox.Option className="combobox__option" key={value} value={value}>
                {label}
              </Combobox.Option>
            ))}
          </Combobox.List>
          <Combobox.Empty className="combobox__empty">No matching colors</Combobox.Empty>
        </Combobox.Root>
      </div>
      <output className="combobox__output">
        <span
          aria-hidden="true"
          style={{
            display: 'inline-block',
            width: '4rem',
            height: '4rem',
            border: '1px solid #64748b',
            borderRadius: '0.5rem',
            backgroundColor: selectedColor?.swatch ?? '#f1f5f9',
            verticalAlign: 'middle',
          }}
        />{' '}
        Selected color: {selectedColor?.label ?? 'None'}
      </output>
    </section>
  );
}

export function App() {
  const [selectedColor, setSelectedColor] = useState<ComboboxValue | null>('ocean-blue');

  return (
    <main className="showcase">
      <header className="showcase__hero">
        <h1>UI Patterns &amp; Advanced Hooks Showcase</h1>
        <p>
          An interactive showcase of accessible compound components and modern React hooks, covering
          modal focus management, keyboard-first selection, and responsive filtering over large
          datasets.
        </p>
      </header>
      <AccordionShowcase />
      <ComboboxShowcase selectedValue={selectedColor} onValueChange={setSelectedColor} />
      <FilteredList items={scenarioCatalog} />
      <ModalShowcase />
    </main>
  );
}
