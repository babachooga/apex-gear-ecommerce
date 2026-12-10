export function createServerErrorPage() {
  const section = document.createElement('section');

  const container = document.createElement('div');
  container.classList.add('container');

  const title = document.createElement('h1');
  title.textContent = 'Something went wrong..';

  const message = document.createElement('p');
  message.textContent = 'We could not establish connection with the server, please try later';

  const buttonWrapper = document.createElement('div');

  container.append(title, message, buttonWrapper);
  section.append(container);

  return section;
}
