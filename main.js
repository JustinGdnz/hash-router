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

const router = {
  "/": tag("div",
    tag("h1", "Hello World!"),
    tag("div", "Welcome!"),
    tag("div",
      tag("a", "click me")
    )
  ),
  "/about": tag("div",
    tag("h1", "About")
  )
}

entry.appendChild(router["/"]);
