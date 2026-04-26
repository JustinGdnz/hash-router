function tag(name, ...children) {
  const element = document.createElement(name);

  for (const child of children) {
    if (typeof (child) === 'string') {
      element.appendChild(document.createTextNode(child));
    } else {
      element.appendChild(child);
    }
  }

  return element;
}

entry.appendChild(tag("h1", "Hello World!"));
