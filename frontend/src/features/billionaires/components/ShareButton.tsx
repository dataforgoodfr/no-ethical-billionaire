import { Button } from '../../../components/Button'
import { LinkIcon } from '../../../components/icons/LinkIcon'

function handleClick() {
  alert('Cette fonctionnalité arrive prochainement !')
}

export function ShareButton() {
  return (
    <Button onClick={handleClick} fullWidth>
      Partager ses impacts
      <LinkIcon />
    </Button>
  )
}
