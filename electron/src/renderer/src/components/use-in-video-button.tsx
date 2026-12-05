import { ClapperboardIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { isEmbedded } from '@/lib/embed';
import { sendToArtify } from '@/lib/artify-bridge';

/** artify: só aparece dentro do app do artify. `onUse` substitui o envio direto (ex.: Dub, que monta o arquivo antes). */
export function UseInVideoButton({
  src,
  name,
  onUse,
  disabled = false,
  iconOnly = true,
}: {
  src?: string;
  name: string;
  onUse?: () => void;
  disabled?: boolean;
  iconOnly?: boolean;
}) {
  const { t } = useTranslation();
  if (!isEmbedded()) return null;
  const label = t('artify.use_in_video');
  const run = () => (onUse ? onUse() : src && void sendToArtify(src, name));
  return (
    <Button
      type="button"
      variant={iconOnly ? 'ghost' : 'outline'}
      size={iconOnly ? 'icon-sm' : 'default'}
      aria-label={label}
      title={label}
      disabled={disabled || (!onUse && !src)}
      onClick={run}
    >
      <ClapperboardIcon />
      {!iconOnly && label}
    </Button>
  );
}
