import app from 'flarum/admin/app';
import Extend from 'flarum/common/extenders';

const t = (key) => app.translator.trans(`ernestdefoe-chronicle.admin.${key}`);

const type = (name, help) => () => ({
  setting: `ernestdefoe-chronicle.show_${name}`,
  type: 'boolean',
  label: t(`show_${name}`),
  help: help ? t(help) : undefined,
});

export const extend = [
  new Extend.Admin()
    .customSetting(() => (
      <div className="Form-group">
        <h3>{t('types_heading')}</h3>
        <p className="helpText">{t('types_help')}</p>
      </div>
    ))
    .setting(type('discussion'))
    .setting(type('reply'))
    .setting(type('like', 'show_like_help'))
    .setting(type('best_answer'))
    .setting(type('badge'))
    .setting(type('joined'))
    .permission(
      () => ({
        icon: 'fas fa-stream',
        label: t('permission_view'),
        permission: 'ernestdefoe-chronicle.viewActivity',
        allowGuest: true,
      }),
      'view'
    ),
];
