import { useBlockProps, InnerBlocks } from '@wordpress/block-editor';

import { addClassNames } from './../_functions/add-class-names.js';
import { makeSaveAttributes } from './../_functions/attributes.js';

// before `isFaq` was introduced (no schema.org FAQPage markup on the list)
const v1 = {

    attributes: {
        openSingle: {
            type: 'boolean',
            default: false,
        },
        marginLeft: {
            type: 'string',
        },
        marginRight: {
            type: 'string',
        },
        marginBefore: {
            type: 'string',
        },
        marginAfter: {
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
            openSingle,
            marginLeft,
            marginRight,
            marginBefore,
            marginAfter,
        } = attributes;

        const ulClassNames = addClassNames( {
            marginLeft,
            marginRight,
            marginBefore,
            marginAfter,
        }, 'accordion list-unstyled' );

        const saveAttributes = makeSaveAttributes( {
            'data-acc-conf': openSingle ? '{ multipleOpen: false }' : '',
        } );

        return (
            <ul { ...useBlockProps.save( { className: ulClassNames, ...saveAttributes } ) } data-acc="">
                <InnerBlocks.Content />
            </ul>
        );
    },
};

export default [ v1 ];
