---
title: Usage of std::make_shared in modern C++
description: Usage of std::make_shared in modern C++
author: Artem Melnyk
authorImage: https://melnyk.fr/img/melnyk.jpg
coverImage: "https://melnyk.fr/media/blog01/DALL·E%202023-02-17%2023.01.43%20-%20depict%20a%20cyberpank%20developer%20working%20on%20a%20computer%2C%20with%20a%20C%2B%2B%20code%20editor%20open%20on%20the%20screen.png"
date: "2023-02-16"
---
# Usage of std::make_shared in modern C++

C++ is a modern and powerful programming language, which is widely used for developing complex software systems. One of the most important features of modern C++ is the smart pointer, which is a wrapper around a raw pointer that provides automatic memory management. In particular, the std::shared_ptr is a widely used smart pointer that allows multiple objects to share ownership of the same resource.

In this context, the std::make_shared function is a very useful tool for creating and managing shared pointers. This function is used to create a new object and return a shared pointer that owns the object. The main advantage of std::make_shared is that it can improve the performance of your code, by reducing the number of memory allocations and reducing the memory overhead of the shared pointer.

Here are some use cases of `std::make_shared` in modern C++:

Creating a new shared pointer:
``` cpp
std::shared_ptr<int> ptr = std::make_shared<int>();
```
This code creates a new shared pointer that owns a dynamically allocated integer.

Creating a new shared pointer with a value:
``` cpp
std::shared_ptr<int> ptr = std::make_shared<int>(42);
```
This code creates a new shared pointer that owns a dynamically allocated integer initialized to the value 42.

Creating a new shared pointer to an array:
``` cpp
std::shared_ptr<int[]> ptr = std::make_shared<int[]>(10);
```
This code creates a new shared pointer that owns a dynamically allocated array of 10 integers.

Creating a new shared pointer to a custom object:
``` cpp
class MyClass {
public:
    int value;
};

std::shared_ptr<MyClass> ptr = std::make_shared<MyClass>();
ptr->value = 42;
```
This code creates a new shared pointer that owns a dynamically allocated object of type MyClass, and sets the value member to 42.

Creating a new shared pointer with a custom deleter:
``` cpp
std::shared_ptr<MyClass> ptr = std::make_shared<MyClass>(
    [] (MyClass* obj) {
        delete obj;
        std::cout << "MyClass object deleted\n";
    }
);
```
This code creates a new shared pointer that owns a dynamically allocated object of type `MyClass`, and sets a custom deleter that prints a message when the object is deleted.

In conclusion, `std::make_shared` is a powerful tool for creating and managing shared pointers in modern C++. It can improve the performance of your code and simplify the management of dynamic memory. Therefore, it is important to learn how to use it effectively in your C++ projects.