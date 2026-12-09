import { Modal } from './components/Modal';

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
      <label>
        <input type="checkbox" defaultChecked />
        Проверить параметры перед началом
      </label>
    </fieldset>
  );
}

function ModalShowcase() {
  return (
    <section aria-labelledby="modal-showcase-heading">
      <h2 id="modal-showcase-heading">Modal dialog</h2>
      <p>Open the session parameters and explore the dialog with the keyboard.</p>
      <Modal.Root>
        <Modal.Trigger>Открыть длинный диалог</Modal.Trigger>
        <Modal.Content>
          <Modal.Title>Условия и параметры сессии</Modal.Title>
          <SessionInformation />
          <SessionOptions />
          <Modal.Close>Закрыть</Modal.Close>
        </Modal.Content>
      </Modal.Root>
    </section>
  );
}

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Component Kit here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
export function App() {
  return (
    <main>
      <h1>Component Kit — start here</h1>
      <p>
        Open <code>docs/TASK.md</code> for the requirements, then work through them with your AI
        assistant as a coach (see <code>AGENTS.md</code>). Log every decision in{' '}
        <code>CHANGELOG.md</code>.
      </p>
      <ModalShowcase />
    </main>
  );
}
