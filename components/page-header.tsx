type PageHeaderProps = {
  eyebrow?: string;
  message: string;
  title: string;
};

export function PageHeader({ eyebrow, message, title }: PageHeaderProps) {
  return (
    <header className="max-w-3xl py-12 sm:py-14">
      {eyebrow ? (
        <p className="mb-4 text-sm font-medium uppercase text-accent">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{message}</p>
    </header>
  );
}
