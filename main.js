function tag(name, ...children) {
  const element = document.createElement(name);

  for (const child of children) {
    if (typeof (child) === 'string') {
      element.appendChild(document.createTextNode(child));
    } else {
      element.appendChild(child);
    }
  }

  element.$att = function (name, value) {
    this.setAttribute(name, value);
    return this;
  }

  return element;
}

window.addEventListener("hashchange", () => {
  let location = document.location.hash.split("#")[1];
  if (!location)
    location = "/"
  alert("Redirecting to " + location);
})

const router = {
  "/": tag("div",
    tag("h1", "Hello World!"),
    tag("div", "Welcome!"),
    tag("div",
      tag("a", "click me").$att("href", "#/about")
    )
  ),
  "/about": tag("div",
    tag("h1", "About"),
    tag("div", "UrMom"),
    tag("div",
      tag("a", "home").$att("href", "#/")
    )
  )
}

entry.appendChild(router["/about"]);
