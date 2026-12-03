import { useBlockProps, InnerBlocks, RichText } from '@wordpress/block-editor';

import { addClassNames } from './../_functions/add-class-names.js';
import { makeSaveAttributes } from './../_functions/attributes.js';

// before `isFaq` was introduced: always with schema.org markup, `itemprop="name"` duplicated on button and span
const v1 = {

    attributes: {
        uniqueId: {
            type: 'string',
        },
        title: {
            type: 'string',
            source: 'html',
            selector: 'button span',
            __experimentalRole: 'content',
        },
        headingLevel: {
            type: 'number',
            default: 3,
        },
        open: {
            type: 'boolean',
            default: false,
        },
        headingId: {
            type: 'string',
            selector: 'h2, h3, h4, h5, h6',
            source: 'attribute',
            attribute: 'id',
        },
        paddingBefore: {
            type: 'string',
        },
        paddingAfter: {
            type: 'string',
        },
        paddingRight: {
            type: 'string',
        },
        paddingLeft: {
            type: 'string',
        },
    },

    supports: {
        html: false,
        className: false,
    },

    // old content has no `isFaq`; it must be set explicitly, as defaults are not applied to migrated attributes
    migrate( attributes ) {
        return { ...attributes, isFaq: true };
    },

    save( { attributes } ) {
        const {
            uniqueId,
            title,
            headingLevel,
            open,
            headingId,
            paddingBefore,
            paddingAfter,
            paddingLeft,
            paddingRight,
        } = attributes;

        const liClassName = addClassNames( {
            paddingBefore,
            paddingAfter,
            paddingLeft,
            paddingRight,
        }, 'accordion-item' );

        const btnClassName = addClassNames( {
            open,
        }, 'acc-header' );

        const contentClassName = addClassNames( {
            open,
        }, 'bsx-acc-content' );

        const saveAttributes = makeSaveAttributes( {} );

        const TagName = 'li';
        const HeadingTagName = `h${headingLevel || 3}`;

        const triggerId = `${uniqueId}-trig`;
        const contentId = `${uniqueId}-cont`;

        return (
            <TagName { ...useBlockProps.save( { className: liClassName, ...saveAttributes } ) } data-acc-itm="" itemscope="" itemprop="mainEntity" itemtype="https://schema.org/Question">
                <section>
                    <HeadingTagName class="h4 my-0" id={ headingId }>
                        <button class={ btnClassName } id={ triggerId } data-bsx="acc" aria-controls={ contentId } aria-expanded={ open ? 'true' : 'false' } itemprop="name">
                            <span class="acc-header-text" itemprop="name"><RichText.Content value={ title } /></span><span class="acc-header-icon"></span>
                        </button>
                    </HeadingTagName>
                    <div class={ contentClassName } id={ contentId } role="region" aria-labeledby={ triggerId } itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
                        <div class="bsx-acc-content-inner" itemprop="text" data-acc-cnt-inr="">
                            <InnerBlocks.Content />
                        </div>
                    </div>
                </section>
            </TagName>
        );
    },
};

export default [ v1 ];
