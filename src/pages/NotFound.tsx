import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { NOT_FOUND } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle(NOT_FOUND.title)
  return (
    <Container className="flex flex-col items-center pt-16 text-center lg:pt-24">
      <p className="logo-type text-[120px] leading-none sm:text-[180px]" aria-hidden>
        404
      </p>
      <h1 className="mt-6 font-display text-[40px] leading-tight font-extrabold text-yellow sm:text-[54px]">{NOT_FOUND.title}</h1>
      <p className="mt-3 max-w-[480px] font-hand text-[24px] text-cyan">{NOT_FOUND.body}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button to="/">{NOT_FOUND.home}</Button>
        <Button to="/course" variant="outline">
          {NOT_FOUND.course}
        </Button>
      </div>
    </Container>
  )
}
