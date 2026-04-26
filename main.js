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

  element.$onclick = function (event) {
    this.onclick = event;
    return this;
  }

  return element;
}

function router(routes) {
  const base = tag("div");

  function redirect() {
    let location = document.location.hash.split("#")[1];

    if (!location)
      location = "/";

    base.replaceChildren(routes[location]());
  }

  redirect();
  window.addEventListener("hashchange", redirect);

  base.update = redirect;
  return base;
}

let count = 0;
const r = router({
  "/": () => tag("div",
    tag("h1", "Hello World!"),
    tag("div", "Welcome!"),
    tag("div",
      tag("a", "click me").$att("href", "#/about")
    ),
    tag("div",
      tag("a", "secret").$att("href", "#/secret")
    )
  ),
  "/about": () => tag("div",
    tag("h1", "About"),
    tag("div", "UrMom: " + count),
    tag("button", "add").$onclick(() => {
      count++;
      r.update();
    }),
    tag("div",
      tag("a", "home").$att("href", "#/")
    )
  ),
  "/secret": () => tag("div",
    tag("h1", "You found a secret!"),
    tag("div", "You must keep it a secret tho"),
    tag("button", "click me for the secret").$onclick(() => {
      alert("UrMrG (iykyk)")
    }),
    tag("div",
      tag("a", "home").$att("href", "#/")
    )
  )
})

entry.appendChild(r);
