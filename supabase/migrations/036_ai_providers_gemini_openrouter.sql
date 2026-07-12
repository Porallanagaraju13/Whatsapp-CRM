-- ============================================================
-- Migration 036: Expand AI Providers to include Gemini & OpenRouter
--
-- Extends the allowed AI providers on `ai_configs` and `ai_usage_log`
-- from ('openai', 'anthropic') to ('openai', 'anthropic', 'gemini', 'openrouter').
-- ============================================================

DO $$
DECLARE
  con_name text;
BEGIN
  -- Drop existing provider check constraint on ai_configs
  FOR con_name IN
    SELECT conname FROM pg_constraint
    WHERE conrelid = 'ai_configs'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%provider%'
  LOOP
    EXECUTE format('ALTER TABLE ai_configs DROP CONSTRAINT %I', con_name);
  END LOOP;

  -- Drop existing provider check constraint on ai_usage_log
  FOR con_name IN
    SELECT conname FROM pg_constraint
    WHERE conrelid = 'ai_usage_log'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%provider%'
  LOOP
    EXECUTE format('ALTER TABLE ai_usage_log DROP CONSTRAINT %I', con_name);
  END LOOP;
END
$$;

ALTER TABLE ai_configs
  ADD CONSTRAINT ai_configs_provider_check
  CHECK (provider IN ('openai', 'anthropic', 'gemini', 'openrouter'));

ALTER TABLE ai_usage_log
  ADD CONSTRAINT ai_usage_log_provider_check
  CHECK (provider IN ('openai', 'anthropic', 'gemini', 'openrouter'));
