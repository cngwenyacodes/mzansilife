/*
 * A photograph's credit: who took it, where it comes from and, when the
 * licence asks for it, the licence itself.
 */
export default function PhotoCredit({ credit }) {
  if (!credit) return null;

  return (
    <>
      <a href={credit.url} target="_blank" rel="noreferrer">
        {credit.author}
      </a>
      , {credit.source}
      {credit.license && (
        <>
          {' ('}
          <a href={credit.licenseUrl} target="_blank" rel="noreferrer">
            {credit.license}
          </a>
          {')'}
        </>
      )}
    </>
  );
}
