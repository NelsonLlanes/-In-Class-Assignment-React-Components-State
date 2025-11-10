HALLO.

this is a simple showcase of how reacts components works.
in this app there is 4 pages. index.js that renders the page. index.css for styling the page,
and 2 components. App.js that is been use as a counter. and Dashboard that is using as the parent element.

on the counter, we are using the useState of count and date declare at the parent component Dashboard.
updating both by calling a function every time that we click on his buttom, and returning p tag with the count and last time that
was update.

we use the same count div 2 times, that means that we have 2 counts. with their own button.
on the Dashbord.js we are declaring the use state of the children, sum the count of both counts and using a function to reset to 0.

returning total count, the counter 2 times and a reset button.