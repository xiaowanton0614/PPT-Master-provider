import { Layers, Settings2 } from "lucide-react";
import { useLocale } from "../../i18n";
import type { TemplateInfo } from "../../lib/types";
import { FontSelector } from "./FontSelector";

interface OptionsPanelProps {
  canvasFormat: string;
  languageMode: "zh" | "en" | "custom";
  customLanguage: string;
  numPages: string;
  detailLevel: string;
  instruction: string;
  theme: string;
  templateId: string;
  templates: TemplateInfo[];
  density: string;
  customFont: string;
  headingFont: string;
  bodyFont: string;
  cjkHeadingFont: string;
  cjkBodyFont: string;
  onCanvasFormatChange: (value: string) => void;
  onLanguageModeChange: (value: "zh" | "en" | "custom") => void;
  onCustomLanguageChange: (value: string) => void;
  onNumPagesChange: (value: string) => void;
  onDetailLevelChange: (value: string) => void;
  onInstructionChange: (value: string) => void;
  onThemeChange: (value: string) => void;
  onTemplateChange: (value: string) => void;
  onManageTemplates: () => void;
  onDensityChange: (value: string) => void;
  onCustomFontChange: (value: string) => void;
  onHeadingFontChange: (value: string) => void;
  onBodyFontChange: (value: string) => void;
  onCjkHeadingFontChange: (value: string) => void;
  onCjkBodyFontChange: (value: string) => void;
}

export function OptionsPanel(props: OptionsPanelProps) {
  const { t } = useLocale();
  return (
    <section className="panel">
      <div className="panel-title-row" style={{ marginBottom: "0.75rem" }}>
        <Settings2 size={15} className="panel-title-icon" />
        <p className="panel-title">{t("options.title")}</p>
      </div>
      <div className="options-grid">
        <label className="form-field">
          <span>
            <Layers size={12} style={{ marginRight: 4, verticalAlign: "middle" }} />
            {t("options.template")}
          </span>
          <select
            value={props.templateId}
            onChange={(event) => {
              if (event.target.value === "__manage__") {
                props.onManageTemplates();
              } else {
                props.onTemplateChange(event.target.value);
              }
            }}
          >
            <option value="">{t("options.templateNone")}</option>
            {props.templates.map((tmpl) => (
              <option key={tmpl.template_id} value={tmpl.template_id}>
                {tmpl.label || tmpl.template_id}
              </option>
            ))}
            <option value="__manage__">{t("options.templateManage")}</option>
          </select>
        </label>
        <label className="form-field">
          <span>{t("options.canvas")}</span>
          <select value={props.canvasFormat} onChange={(event) => props.onCanvasFormatChange(event.target.value)}>
            <option value="ppt169">{t("options.canvas169")}</option>
            <option value="ppt43">{t("options.canvas43")}</option>
          </select>
        </label>
        <label className="form-field">
          <span>{t("options.language")}</span>
          <select
            value={props.languageMode}
            onChange={(event) =>
              props.onLanguageModeChange(event.target.value as "zh" | "en" | "custom")
            }
          >
            <option value="zh">{t("options.languageZh")}</option>
            <option value="en">{t("options.languageEn")}</option>
            <option value="custom">{t("options.languageCustom")}</option>
          </select>
          {props.languageMode === "custom" ? (
            <input
              type="text"
              value={props.customLanguage}
              onChange={(event) => props.onCustomLanguageChange(event.target.value)}
              placeholder={t("options.languageCustomPlaceholder")}
            />
          ) : null}
        </label>
        <label className="form-field">
          <span>{t("options.pages")}</span>
          <input
            type="number"
            min="0"
            value={props.numPages}
            onChange={(event) => props.onNumPagesChange(event.target.value)}
            placeholder={t("options.auto")}
          />
        </label>
        <label className="form-field">
          <span>{t("options.detailLevel")}</span>
          <select value={props.detailLevel} onChange={(event) => props.onDetailLevelChange(event.target.value)}>
            <option value="normal">{t("options.detailNormal")}</option>
            <option value="high">{t("options.detailHigh")}</option>
            <option value="very_high">{t("options.detailVeryHigh")}</option>
          </select>
        </label>
      </div>

      <label className="form-field">
        <span>{t("options.theme")}</span>
        <textarea
          rows={2}
          value={props.theme}
          onChange={(event) => props.onThemeChange(event.target.value)}
          placeholder={t("options.themePlaceholder")}
        />
      </label>

      <label className="form-field">
        <span>{t("options.density")}</span>
        <select value={props.density} onChange={(event) => props.onDensityChange(event.target.value)}>
          <option value="compact">{t("options.densityCompact")}</option>
          <option value="normal">{t("options.densityNormal")}</option>
          <option value="spacious">{t("options.densitySpacious")}</option>
        </select>
      </label>
      <label className="form-field">
        <span>{t("options.customFont")}</span>
        <FontSelector
          value={props.customFont}
          onChange={props.onCustomFontChange}
          headingFont={props.headingFont}
          onHeadingFontChange={props.onHeadingFontChange}
          bodyFont={props.bodyFont}
          onBodyFontChange={props.onBodyFontChange}
          cjkHeadingFont={props.cjkHeadingFont}
          onCjkHeadingFontChange={props.onCjkHeadingFontChange}
          cjkBodyFont={props.cjkBodyFont}
          onCjkBodyFontChange={props.onCjkBodyFontChange}
        />
      </label>

      <label className="form-field">
        <span>{t("options.instruction")}</span>
        <textarea
          rows={4}
          value={props.instruction}
          onChange={(event) => props.onInstructionChange(event.target.value)}
          placeholder={t("options.instructionPlaceholder")}
        />
      </label>
    </section>
  );
}
