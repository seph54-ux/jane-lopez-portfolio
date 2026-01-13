export function SiteFooter() {
    return (
      <footer className="bg-secondary py-6">
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Jane M. Lopez. All rights reserved.
          </p>
        </div>
      </footer>
    );
  }
  