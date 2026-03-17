# Contributing to RoMarket

Thank you for your interest in contributing to RoMarket! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

We are committed to providing a welcoming and inspiring community for all. Please read and adhere to our Code of Conduct:

- Be respectful and inclusive
- Welcome diverse perspectives
- Focus on constructive feedback
- Report inappropriate behavior to the maintainers

## How to Contribute

### Reporting Bugs

Before creating a bug report, please check the issue list to ensure the bug hasn't already been reported.

**To report a bug, please include:**

1. **Title** - Clear, descriptive title
2. **Description** - What you expected vs. what actually happened
3. **Steps to Reproduce** - Exact steps to reproduce the issue
4. **Screenshots** - If applicable, include screenshots or videos
5. **Environment** - Browser, OS, and any relevant versions
6. **Additional Context** - Any other relevant information

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

1. **Title** - Clear, descriptive title
2. **Description** - Detailed description of the suggested enhancement
3. **Motivation** - Why would this enhancement be useful?
4. **Alternatives** - Alternative solutions or features you've considered
5. **Examples** - Examples of similar features in other projects

### Pull Requests

**Process:**

1. Fork the repository
2. Create a new branch for your feature (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test thoroughly in multiple browsers
5. Commit with clear messages (`git commit -m 'Add amazing feature'`)
6. Push to your fork (`git push origin feature/amazing-feature`)
7. Open a Pull Request with a clear description

**PR Guidelines:**

- Keep PRs focused on a single feature or fix
- Include a clear description of what changed and why
- Reference any related issues
- Test on mobile devices
- Follow the existing code style
- Update documentation if needed

## Development Guidelines

### Code Style

**HTML:**
- Use semantic HTML5 elements
- Include proper ARIA labels for accessibility
- Use meaningful class names
- Indent with 2 spaces

**CSS:**
- Follow BEM-inspired naming conventions
- Use CSS custom properties for theming
- Keep selectors specific but not overly complex
- Group related rules together
- Comment complex sections

**JavaScript:**
- Use ES6+ features
- Write clear, self-documenting code
- Add comments for complex logic
- Use meaningful variable names
- Avoid global variables

### Testing

Before submitting a PR, please test:

1. **Functionality** - All features work as intended
2. **Responsiveness** - Layout works on mobile, tablet, and desktop
3. **Browsers** - Works in Chrome, Firefox, Safari, and Edge
4. **Accessibility** - Keyboard navigation works, screen readers compatible
5. **Performance** - No console errors, reasonable load times

### Documentation

- Update README.md if adding new features
- Add comments to complex code sections
- Update CHANGELOG.md with your changes
- Include examples for new features

## Commit Messages

Write clear, descriptive commit messages:

```
Add feature: Brief description

- Detailed explanation of changes
- Any breaking changes
- References to related issues
```

**Examples:**
- `Add search functionality to marketplace`
- `Fix admin panel modal closing issue`
- `Improve mobile responsiveness on voucher grid`
- `Update FAQ styling for better accessibility`

## Project Structure

```
romarket-web/
├── client/
│   └── public/
│       ├── index.html          # Main HTML
│       ├── styles.css          # Stylesheet
│       └── script.js           # JavaScript
├── README.md                   # Documentation
├── LICENSE                     # MIT License
└── CONTRIBUTING.md            # This file
```

## Areas for Contribution

### High Priority
- Backend API integration
- User authentication system
- Payment gateway integration
- Bug fixes and performance improvements

### Medium Priority
- Additional language support
- Enhanced analytics
- Mobile app version
- Advanced search features

### Low Priority
- UI/UX improvements
- Additional themes
- Documentation improvements
- Code refactoring

## Getting Help

- **Questions?** Open a GitHub Discussion
- **Issues?** Check existing issues or create a new one
- **Ideas?** Share in GitHub Discussions
- **Security?** Email security@romarket.com (do not open public issues)

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project website

## License

By contributing to RoMarket, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to RoMarket! 🎉
