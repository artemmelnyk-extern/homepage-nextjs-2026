---
title: As software developer C++ 11 when I should use keyword noexcept in lambda function?
description: As software developer C++ 11 when I should use keyword noexcept in lambda function? to ChatGPT?
author: Artem Melnyk
authorImage: https://melnyk.fr/img/melnyk.jpg
coverImage: "https://melnyk.fr/media/blog01/DALL%C2%B7E%202023-01-15%2021.16.31%20-%20humanoid%20robot%20ballet%20dancer%20dances%20on%20the%20scene%20photorealistic.png"
date: "2023-01-16"
---
# Will the robot dance in 2023?

As a software developer, you should use the noexcept keyword in lambda functions when you know that the lambda does not throw any exceptions, in order to help the compiler optimize the code.

For example, if you have a lambda that performs a simple mathematical operation or a call to a non-throwing function, you can use noexcept to indicate that the lambda does not throw:

``` cpp
auto lambda = []() noexcept { return 5 + 7; };
```
Another one
``` cpp
auto lambda = []() noexcept { std::cout << "Hello World" << std::endl; };
```
and this one:

``` cpp
std::vector<int> v = {3, 1, 4, 1, 5, 9};
std::sort(v.begin(), v.end(), [](const auto& a, const auto& b) noexcept { return a < b; });
```