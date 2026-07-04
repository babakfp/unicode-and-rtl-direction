this is a spec to fix rtl text direction for browsers, operating systems or whatever rendering engiens...

i'm gonna explain things thinking that my main audiense is LTR users. so i'll try as much as possible to make things to work in your point of view and how you understand...

lets forget about dir=auto (a consept from web) and lets forget about rtl direction too.

lets focus on ltr and ltr only.

```
100 900
```

this text is written and read from left to right.

```
100 900
^^^^^^^
1234567
```

you can see it in order ^^^.

```
ABC DEF
^^^^^^^
1234567
```

same with letters ^^^.

```
ABC 100 DEF 900
^^^^^^^^^^^^^^^
123456789111111
         012345
```

same with numbers and letters ^^^.
