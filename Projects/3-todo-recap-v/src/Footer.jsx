export function Footer() {
  return (
    // Using <footer> tag is better for SEO/Accessibility
    <footer className="text-center py-5 border-t">
      <p className="text-gray-600">
        &copy; {new Date().getFullYear()} Avinandan Roy | Todo List App. All
        rights reserved.
      </p>
    </footer>
  );
}
